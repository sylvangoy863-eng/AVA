const socket = io();
let peer;
let localStream;
let userId;

// Register service worker for PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('Service Worker registered:', registration);
      })
      .catch((error) => {
        console.log('Service Worker registration failed:', error);
      });
  });
}

const registerForm = document.getElementById('registerForm');
const userIdDisplay = document.getElementById('userId');
const callSection = document.getElementById('call');
const callBtn = document.getElementById('callBtn');
const hangupBtn = document.getElementById('hangupBtn');
const targetIdInput = document.getElementById('targetId');
const localVideo = document.getElementById('localVideo');
const remoteVideo = document.getElementById('remoteVideo');
const videoContainer = document.getElementById('videoContainer');

registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;

  console.log('Tentative d\'inscription avec nom:', name, 'email:', email);

  try {
    const response = await fetch('/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email })
    });

    console.log('Réponse reçue:', response.status, response.statusText);

    const data = await response.json();
    console.log('Données reçues:', data);

    if (response.ok) {
      userId = data.id;
      userIdDisplay.textContent = `Votre ID: ${userId}`;
      document.getElementById('registration').classList.add('hidden');
      callSection.classList.remove('hidden');
      socket.emit('join', userId);
      console.log('Inscription réussie, ID:', userId);
    } else {
      alert(data.error);
      console.error('Erreur serveur:', data.error);
    }
  } catch (err) {
    alert('Erreur de connexion au serveur. Vérifiez que le serveur est en cours d\'exécution.');
    console.error('Erreur fetch:', err);
  }
});

callBtn.addEventListener('click', async () => {
  const targetId = targetIdInput.value;
  if (!targetId) return alert('Entrez un ID valide');

  try {
    localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    localVideo.srcObject = localStream;

    peer = new SimplePeer({ initiator: true, trickle: true, stream: localStream });

    peer.on('signal', (data) => {
      if (data.type === 'offer') {
        socket.emit('call-user', { targetId, offer: data });
      } else if (data.candidate) {
        socket.emit('ice-candidate', { to: targetId, candidate: data });
      }
    });

    peer.on('stream', (stream) => {
      remoteVideo.srcObject = stream;
      videoContainer.classList.remove('hidden');
    });

    peer.on('close', () => {
      hangup();
    });

    callBtn.classList.add('hidden');
    hangupBtn.classList.remove('hidden');
  } catch (err) {
    console.error('Erreur accès média:', err);
  }
});

hangupBtn.addEventListener('click', () => {
  hangup();
});

socket.on('incoming-call', (data) => {
  const { from, offer } = data;
  if (confirm(`Appel entrant de ${from}. Accepter?`)) {
    answerCall(offer, from);
  }
});

socket.on('call-answered', (data) => {
  peer.signal(data.answer);
});

socket.on('ice-candidate', (data) => {
  peer.signal(data.candidate);
});

socket.on('call-error', (msg) => {
  alert(msg);
  hangup();
});

function answerCall(offer, from) {
  navigator.mediaDevices.getUserMedia({ video: true, audio: true }).then((stream) => {
    localStream = stream;
    localVideo.srcObject = localStream;

    peer = new SimplePeer({ initiator: false, trickle: false, stream });

    peer.on('signal', (data) => {
      socket.emit('answer-call', { to: from, answer: data });
    });

    peer.on('stream', (stream) => {
      remoteVideo.srcObject = stream;
      videoContainer.classList.remove('hidden');
    });

    peer.on('close', () => {
      hangup();
    });

    peer.signal(offer);
    callBtn.classList.add('hidden');
    hangupBtn.classList.remove('hidden');
  });
}

function hangup() {
  if (peer) peer.destroy();
  if (localStream) localStream.getTracks().forEach(track => track.stop());
  localVideo.srcObject = null;
  remoteVideo.srcObject = null;
  videoContainer.classList.add('hidden');
  callBtn.classList.remove('hidden');
  hangupBtn.classList.add('hidden');
}

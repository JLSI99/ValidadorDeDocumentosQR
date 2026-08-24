const html5QrcodeScanner = new Html5QrcodeScanner("reader", { 
    fps: 10, 
    qrbox: {width: 250, height: 250} 
}, false);

function onScanSuccess(decodedText, decodedResult) {
    html5QrcodeScanner.pause();
    
    fetch(`/api/validar/${decodedText}`)
        .then(response => response.json())
        .then(data => {
            mostrarResultado(data, decodedText);
        })
        .catch(error => {
            console.error("Error:", error);
            alert("Error al conectar con el servidor");
            html5QrcodeScanner.resume();
        });
}

function onScanFailure(error) {
}

function mostrarResultado(response, qrLeido) {
    document.getElementById('reader').classList.add('hidden');
    const resultCard = document.getElementById('result-card');
    const resultStatus = document.getElementById('result-status');
    const resultName = document.getElementById('result-name');
    const resultId = document.getElementById('result-id');

    resultCard.classList.remove('hidden', 'valido', 'invalido');

    if (response.success) {
        if(response.data.estado === 'VÁLIDO'){
            resultCard.classList.add('valido');
            resultStatus.innerText = "✅ DOCUMENTO VÁLIDO";
        } else {
            resultCard.classList.add('invalido');
            resultStatus.innerText = "❌ DOCUMENTO REVOCADO";
        }
        resultName.innerText = response.data.nombre_propietario;
        resultId.innerText = response.data.id_documento;
    } else {
        resultCard.classList.add('invalido');
        resultStatus.innerText = "❌ DOCUMENTO FALSO / NO ENCONTRADO";
        resultName.innerText = "Desconocido";
        resultId.innerText = qrLeido;
    }
}

function reiniciarEscaner() {
    document.getElementById('result-card').classList.add('hidden');
    document.getElementById('reader').classList.remove('hidden');
    html5QrcodeScanner.resume();
}

html5QrcodeScanner.render(onScanSuccess, onScanFailure);
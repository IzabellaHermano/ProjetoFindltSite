//Tema da Pagina
const tema = document.getElementById('temaFundo');
tema.addEventListener('click', () => {
    const corAtual = document.body.style.backgroundColor;
    if (corAtual === 'rgb(238, 232, 219)' || corAtual === '') {
        document.body.style.backgroundColor = '#303030';
    } else {
        document.body.style.backgroundColor = '#eee8db';
    }
});
// Mapa Leaflet
const mapa = L.map("mapa").setView([-23.5505, -46.6333], 13); // São Paulo inicial
// Tile do mapa
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
}).addTo(mapa);
// Botão para simular localização da Tag
document.getElementById("btnLocalizar").addEventListener("click", () => {
    // Exemplo: localização fictícia (pode vir do backend depois)
    const latitude = -23.5919463;
    const longitude = -46.6423062;
    // Adiciona marcador
    L.marker([latitude, longitude])
        .addTo(mapa)
        .bindPopup("Sua Tag está aqui!")
        .openPopup();
    // Centraliza no ponto
    mapa.setView([latitude, longitude], 15);
});
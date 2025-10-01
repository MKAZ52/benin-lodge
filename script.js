// Fonction pour cacher le splash screen
function hideSplashScreen() {
    const splash = document.getElementById('splashScreen');
    const navbar = document.querySelector('nav.navbar');
    const container = document.querySelector('.container.mt-4');
    
    // Cacher le splash screen
    splash.classList.add('hidden');
    
    // Afficher la navbar et le contenu
    setTimeout(() => {
        splash.style.display = 'none';
        navbar.style.display = 'block';
        container.style.display = 'block';
    }, 500);
}

// Modèle de données
class ReservationModel {
    constructor() {
        this.reservations = [];
        this.hotels = [];
        this.typesChambres = [];
        this.initDB();
    }

    // Initialisation de la base de données (simulée avec localStorage)
    initDB() {
        // Vérifier si les données existent déjà
        const storedReservations = localStorage.getItem('reservations');
        const storedHotels = localStorage.getItem('hotels');
        const storedTypes = localStorage.getItem('typesChambres');

        if (storedReservations) {
            this.reservations = JSON.parse(storedReservations);
        } else {
            // Données de test
            this.reservations = [
                { id_reservation: 1, nom_client: 'Jean Dupont', telephone_client: '+229 90 12 34 56', email_client: 'jean.dupont@email.com', id_hotel: 1, id_type: 2, date_arrivee: '2024-01-15', date_depart: '2024-01-18', nombre_nuits: 3, montant_total: 105000.00, statut: 'confirmée' },
                { id_reservation: 2, nom_client: 'Marie Coulibaly', telephone_client: '+229 91 23 45 67', email_client: 'marie.c@email.com', id_hotel: 2, id_type: 3, date_arrivee: '2024-01-20', date_depart: '2024-01-22', nombre_nuits: 2, montant_total: 110000.00, statut: 'en attente' },
                { id_reservation: 3, nom_client: 'Ahmed Boko', telephone_client: '+229 92 34 56 78', email_client: 'ahmed.b@email.com', id_hotel: 1, id_type: 1, date_arrivee: '2024-01-25', date_depart: '2024-01-27', nombre_nuits: 2, montant_total: 50000.00, statut: 'annulée' },
                { id_reservation: 4, nom_client: 'Fatima Traoré', telephone_client: '+229 93 45 67 89', email_client: 'fatima.t@email.com', id_hotel: 3, id_type: 4, date_arrivee: '2024-02-01', date_depart: '2024-02-05', nombre_nuits: 4, montant_total: 340000.00, statut: 'confirmée' },
                { id_reservation: 5, nom_client: 'Koffi Adjovi', telephone_client: '+229 94 56 78 90', email_client: 'koffi.a@email.com', id_hotel: 2, id_type: 1, date_arrivee: '2024-02-10', date_depart: '2024-02-12', nombre_nuits: 2, montant_total: 50000.00, statut: 'en attente' }
            ];
            localStorage.setItem('reservations', JSON.stringify(this.reservations));
        }

        if (storedHotels) {
            this.hotels = JSON.parse(storedHotels);
        } else {
            this.hotels = [
                { id_hotel: 1, nom_hotel: 'Golden Tulip Le Diplomate', ville: 'Cotonou', adresse: 'Rue de la Marina, Cotonou', telephone: '+229 21 30 00 00', email: 'contact@goldentulip.com', etoiles: 4 },
                { id_hotel: 2, nom_hotel: 'Azalaï Hôtel de la Plage', ville: 'Grand-Popo', adresse: 'Bord de mer, Grand-Popo', telephone: '+229 22 66 00 00', email: 'contact@azalai.com', etoiles: 3 },
                { id_hotel: 3, nom_hotel: 'Auberge de Grand-Popo', ville: 'Grand-Popo', adresse: 'Centre ville, Grand-Popo', telephone: '+229 22 66 10 00', email: 'contact@auberge.com', etoiles: 2 }
            ];
            localStorage.setItem('hotels', JSON.stringify(this.hotels));
        }

        if (storedTypes) {
            this.typesChambres = JSON.parse(storedTypes);
        } else {
            this.typesChambres = [
                { id_type: 1, nom_type: 'Chambre Standard', description: 'Chambre simple avec lit double', tarif_nuit: 25000.00, capacite_personnes: 2 },
                { id_type: 2, nom_type: 'Chambre Supérieure', description: 'Chambre avec balcon et vue', tarif_nuit: 35000.00, capacite_personnes: 2 },
                { id_type: 3, nom_type: 'Suite Junior', description: 'Suite avec salon et chambre', tarif_nuit: 55000.00, capacite_personnes: 3 },
                { id_type: 4, nom_type: 'Suite Présidentielle', description: 'Suite luxueuse avec jacuzzi', tarif_nuit: 85000.00, capacite_personnes: 4 }
            ];
            localStorage.setItem('typesChambres', JSON.stringify(this.typesChambres));
        }
    }

    // Récupérer toutes les réservations
    getAllReservations() {
        return this.reservations;
    }

    // Récupérer un hôtel par ID
    getHotelById(id) {
        return this.hotels.find(h => h.id_hotel == id);
    }

    // Récupérer un type de chambre par ID
    getTypeById(id) {
        return this.typesChambres.find(t => t.id_type == id);
    }

    // Ajouter une nouvelle réservation
    addReservation(data) {
        const newId = Math.max(...this.reservations.map(r => r.id_reservation), 0) + 1;
        const reservation = {
            id_reservation: newId,
            ...data,
            statut: 'en attente'
        };
        this.reservations.push(reservation);
        localStorage.setItem('reservations', JSON.stringify(this.reservations));
        return reservation;
    }

    // Mettre à jour le statut d'une réservation
    updateStatus(id, statut) {
        const reservation = this.reservations.find(r => r.id_reservation == id);
        if (reservation) {
            reservation.statut = statut;
            localStorage.setItem('reservations', JSON.stringify(this.reservations));
            return true;
        }
        return false;
    }

    // Calculer le nombre de nuits
    calculateNights(dateArrivee, dateDepart) {
        const arrivee = new Date(dateArrivee);
        const depart = new Date(dateDepart);
        const diffTime = Math.abs(depart - arrivee);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    }

    // Calculer le montant total
    calculateTotal(nuits, tarifNuit) {
        return nuits * tarifNuit;
    }
}

// Contrôleur
class ReservationController {
    constructor() {
        this.model = new ReservationModel();
        
        // Déterminer quelle page on est
        const path = window.location.pathname.split('/').pop();
        if (path === 'index.html') {
            this.initDashboard();
        } else if (path === 'reservations.html') {
            this.initReservations();
        } else if (path === 'new-reservation.html') {
            this.initNewReservation();
        }
    }

    // Initialisation du tableau de bord
    initDashboard() {
        this.loadHotels();
        this.loadTypesChambres();
        this.loadDashboardData();
        
        // Écouteurs d'événements
        document.getElementById('checkInDate').addEventListener('change', () => this.calculateNightsAndAmount());
        document.getElementById('checkOutDate').addEventListener('change', () => this.calculateNightsAndAmount());
        document.getElementById('roomTypeSelect').addEventListener('change', () => this.calculateNightsAndAmount());
    }

    // Initialisation de la liste des réservations
    initReservations() {
        this.loadHotels();
        this.loadTypesChambres();
        this.loadReservations();
        
        // Écouteurs d'événements
        document.getElementById('statusFilter').addEventListener('change', () => this.filterReservations());
        document.getElementById('hotelFilter').addEventListener('change', () => this.filterReservations());
        document.getElementById('searchInput').addEventListener('input', () => this.filterReservations());
    }

    // Initialisation de la nouvelle réservation
    initNewReservation() {
        this.loadHotels();
        this.loadTypesChambres();
        
        // Écouteurs d'événements
        document.getElementById('reservationForm').addEventListener('submit', (e) => this.submitReservation(e));
        document.getElementById('checkInDate').addEventListener('change', () => this.calculateNightsAndAmount());
        document.getElementById('checkOutDate').addEventListener('change', () => this.calculateNightsAndAmount());
        document.getElementById('roomTypeSelect').addEventListener('change', () => this.calculateNightsAndAmount());
        document.getElementById('confirmBtn').addEventListener('click', () => this.confirmReservationDirectly());
    }

    // Charger les hôtels
    loadHotels() {
        const select = document.getElementById('hotelSelect');
        if (select) {
            select.innerHTML = '<option value="">-- Sélectionner un hôtel --</option>';
            this.model.hotels.forEach(hotel => {
                const option = document.createElement('option');
                option.value = hotel.id_hotel;
                option.textContent = `${hotel.nom_hotel} - ${hotel.ville}`;
                select.appendChild(option);
            });
        }

        const hotelFilter = document.getElementById('hotelFilter');
        if (hotelFilter) {
            hotelFilter.innerHTML = '<option value="">Tous les hôtels</option>';
            this.model.hotels.forEach(hotel => {
                const option = document.createElement('option');
                option.value = hotel.id_hotel;
                option.textContent = hotel.nom_hotel;
                hotelFilter.appendChild(option);
            });
        }
    }

    // Charger les types de chambres
    loadTypesChambres() {
        const select = document.getElementById('roomTypeSelect');
        if (select) {
            select.innerHTML = '<option value="">-- Sélectionner un type --</option>';
            this.model.typesChambres.forEach(type => {
                const option = document.createElement('option');
                option.value = type.id_type;
                option.textContent = `${type.nom_type} - ${this.formatCurrency(type.tarif_nuit)}/nuit`;
                option.dataset.tarif = type.tarif_nuit;
                select.appendChild(option);
            });
        }
    }

    // Charger les données du tableau de bord
    loadDashboardData() {
        const reservations = this.model.getAllReservations();
        const total = reservations.length;
        const pending = reservations.filter(r => r.statut === 'en attente').length;
        const confirmed = reservations.filter(r => r.statut === 'confirmée').length;
        const revenue = reservations.filter(r => r.statut === 'confirmée').reduce((sum, r) => sum + r.montant_total, 0);
        
        document.getElementById('totalReservations').textContent = total;
        document.getElementById('pendingReservations').textContent = pending;
        document.getElementById('confirmedReservations').textContent = confirmed;
        document.getElementById('monthlyRevenue').textContent = `${this.formatCurrency(revenue)}`;
        
        // Charger les réservations récentes
        const recent = reservations.slice(0, 5).reverse();
        const tbody = document.getElementById('recentReservations');
        tbody.innerHTML = '';
        recent.forEach(res => {
            const hotel = this.model.getHotelById(res.id_hotel);
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${res.nom_client}</td>
                <td>${hotel ? hotel.nom_hotel : ''}</td>
                <td>${this.formatDate(res.date_arrivee)} → ${this.formatDate(res.date_depart)}</td>
                <td><span class="status-badge status-${res.statut.replace(/\s+/g, '-')}" style="font-size: 0.8rem;">${res.statut}</span></td>
            `;
            tbody.appendChild(row);
        });
    }

    // Charger les réservations
    loadReservations() {
        const reservations = this.model.getAllReservations();
        this.displayReservations(reservations);
    }

    // Affichage des réservations dans la liste
    displayReservations(data) {
        const table = document.getElementById('reservationsTable');
        table.innerHTML = '';
        
        data.forEach(reservation => {
            const hotel = this.model.getHotelById(reservation.id_hotel);
            const typeChambre = this.model.getTypeById(reservation.id_type);
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>#${reservation.id_reservation.toString().padStart(3, '0')}</td>
                <td>${reservation.nom_client}</td>
                <td>${reservation.telephone_client || ''}<br>${reservation.email_client || ''}</td>
                <td>${hotel ? hotel.nom_hotel : ''}</td>
                <td><span class="badge badge-status ${typeChambre ? typeChambre.nom_type.toLowerCase().replace(/\s+/g, '-') : ''}" style="font-size: 0.8rem;">${typeChambre ? typeChambre.nom_type : ''}</span></td>
                <td>${this.formatDate(reservation.date_arrivee)}</td>
                <td>${this.formatDate(reservation.date_depart)}</td>
                <td>${this.formatCurrency(reservation.montant_total)}</td>
                <td><span class="status-badge status-${reservation.statut.replace(/\s+/g, '-')}" style="font-size: 0.8rem;">${reservation.statut}</span></td>
            `;
            table.appendChild(row);
        });
    }

    // Filtrage des réservations
    filterReservations() {
        const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
        const statusFilter = document.getElementById('statusFilter')?.value || '';
        const hotelFilter = document.getElementById('hotelFilter')?.value || '';
        
        let filtered = this.model.getAllReservations();
        
        if (searchTerm) {
            filtered = filtered.filter(res => 
                res.nom_client.toLowerCase().includes(searchTerm) ||
                res.telephone_client.includes(searchTerm) ||
                res.email_client.toLowerCase().includes(searchTerm)
            );
        }
        
        if (statusFilter) {
            filtered = filtered.filter(res => res.statut === statusFilter);
        }
        
        if (hotelFilter) {
            filtered = filtered.filter(res => res.id_hotel == hotelFilter);
        }
        
        this.displayReservations(filtered);
    }

    // Calcul du nombre de nuits et du montant total
    calculateNightsAndAmount() {
        const checkIn = document.getElementById('checkInDate').value;
        const checkOut = document.getElementById('checkOutDate').value;
        const typeSelect = document.getElementById('roomTypeSelect');
        
        if (checkIn && checkOut && typeSelect.value) {
            const arrivee = new Date(checkIn);
            const depart = new Date(checkOut);
            
            if (depart > arrivee) {
                const diffTime = Math.abs(depart - arrivee);
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                
                document.getElementById('nightsCount').textContent = diffDays;
                
                const tarif = parseFloat(typeSelect.options[typeSelect.selectedIndex].dataset.tarif);
                const total = diffDays * tarif;
                
                document.getElementById('pricePerNight').textContent = this.formatCurrency(tarif);
                document.getElementById('totalAmount').textContent = this.formatCurrency(total);
            } else {
                document.getElementById('nightsCount').textContent = '0';
                document.getElementById('pricePerNight').textContent = '0 FCFA';
                document.getElementById('totalAmount').textContent = '0 FCFA';
            }
        }
    }

    // Soumission du formulaire de réservation
    submitReservation(e) {
        e.preventDefault();
        
        const formData = {
            nom_client: document.getElementById('clientName').value,
            telephone_client: document.getElementById('clientPhone').value,
            email_client: document.getElementById('clientEmail').value,
            id_hotel: document.getElementById('hotelSelect').value,
            id_type: document.getElementById('roomTypeSelect').value,
            date_arrivee: document.getElementById('checkInDate').value,
            date_depart: document.getElementById('checkOutDate').value,
            nombre_nuits: parseInt(document.getElementById('nightsCount').textContent),
            montant_total: parseFloat(document.getElementById('totalAmount').textContent.replace(/[^\d.-]/g, '')),
            statut: 'en attente'
        };
        
        try {
            this.model.addReservation(formData);
            alert('Réservation enregistrée avec succès !');
            document.getElementById('reservationForm').reset();
            document.getElementById('nightsCount').textContent = '0';
            document.getElementById('pricePerNight').textContent = '0 FCFA';
            document.getElementById('totalAmount').textContent = '0 FCFA';
            window.location.href = 'index.html';
        } catch (error) {
            console.error('Erreur:', error);
            alert('Une erreur est survenue');
        }
    }

    // Enregistrer et confirmer directement
    confirmReservationDirectly() {
        document.getElementById('confirmBtn').disabled = true;
        document.getElementById('confirmBtn').innerHTML = '<i class="fas fa-spinner fa-spin me-1"></i> Confirmer...';
        
        const formData = {
            nom_client: document.getElementById('clientName').value,
            telephone_client: document.getElementById('clientPhone').value,
            email_client: document.getElementById('clientEmail').value,
            id_hotel: document.getElementById('hotelSelect').value,
            id_type: document.getElementById('roomTypeSelect').value,
            date_arrivee: document.getElementById('checkInDate').value,
            date_depart: document.getElementById('checkOutDate').value,
            nombre_nuits: parseInt(document.getElementById('nightsCount').textContent),
            montant_total: parseFloat(document.getElementById('totalAmount').textContent.replace(/[^\d.-]/g, '')),
            statut: 'confirmée'
        };
        
        fetch('server/api.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                action: 'addReservation',
                ...formData
            })
        })
        .then(response => response.json())
        .then(data => {
            document.getElementById('confirmBtn').disabled = false;
            document.getElementById('confirmBtn').innerHTML = '<i class="fas fa-check me-1"></i> Enregistrer et confirmer';
            
            if (data.success) {
                alert('Réservation confirmée avec succès !');
                document.getElementById('newReservationForm').reset();
                document.getElementById('nightsCount').textContent = '0';
                document.getElementById('pricePerNight').textContent = '0 FCFA';
                document.getElementById('totalAmount').textContent = '0 FCFA';
                window.location.href = 'index.html';
            } else {
                alert('Erreur lors de la confirmation');
            }
        })
        .catch(error => {
            console.error('Erreur:', error);
            document.getElementById('confirmBtn').disabled = false;
            document.getElementById('confirmBtn').innerHTML = '<i class="fas fa-check me-1"></i> Enregistrer et confirmer';
            alert('Une erreur est survenue');
        });
    }

    // Export CSV
    exportCSV() {
        const reservations = this.model.getAllReservations();
        const headers = ['ID', 'Client', 'Contact', 'Hôtel', 'Chambre', 'Arrivée', 'Départ', 'Montant', 'Statut'];
        let csv = headers.join(',') + '\n';
        
        reservations.forEach(res => {
            const hotel = this.model.getHotelById(res.id_hotel);
            const type = this.model.getTypeById(res.id_type);
            csv += `"${res.id_reservation}","${res.nom_client}","${res.telephone_client} ${res.email_client}","${hotel ? hotel.nom_hotel : ''}","${type ? type.nom_type : ''}","${res.date_arrivee}","${res.date_depart}","${res.montant_total}","${res.statut}"\n`;
        });
        
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.setAttribute('href', URL.createObjectURL(blob));
        link.setAttribute('download', 'reservations.csv');
        link.click();
    }

    // Formater la date
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR');
    }

    // Formater la devise
    formatCurrency(amount) {
        return new Intl.NumberFormat('fr-FR', {
            style: 'currency',
            currency: 'XOF'
        }).format(amount);
    }
}

// Vues
function showReservations() {
    window.location.href = 'reservations.html';
}

function showAddReservation() {
    window.location.href = 'new-reservation.html';
}

function filterReservations() {
    controller.filterReservations();
}

// Initialisation
let controller;
document.addEventListener('DOMContentLoaded', function() {
    // Simuler un court délai de chargement
    setTimeout(() => {
        controller = new ReservationController();
        hideSplashScreen(); // Cacher le splash screen
    }, 1500); // 1.5 secondes de chargement
});
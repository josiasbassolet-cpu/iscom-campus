// ========== SCRIPT PRINCIPAL POUR LE SITE ISCOM ==========

// Attendre que la page soit complètement chargée
document.addEventListener('DOMContentLoaded', function() {
    
    console.log("Site ISCOM chargé avec succès !");
    
    initialiserCarrousel();
    
    initialiserFormulaireInscription();

    initialiserSelecteurNiveau();
    
    initialiserAnimationCartes();
    
    initialiserMenuMobile();
    
    // ========== 7. AFFICHAGE DE LA DATE COURANTE ==========
    afficherDateCourante();
    
    // ========== 8. COMPTEUR DE CARACTÈRES (si présent) ==========
    initialiserCompteurCaracteres();
    
});

// ========== CARROUSEL INFINI - DÉFILEMENT CONTINU SANS ARRÊT ==========
document.addEventListener('DOMContentLoaded', function() {
    console.log("Site ISCOM Ouagadougou chargé avec succès !");
    console.log("✅ Carrousel à défilement continu activé - Animation infinie");
    
    // Vérifier que l'animation CSS fonctionne
    const piste = document.getElementById('piste-carrousel');
    
    if (piste) {
        // Ajouter un indicateur visuel
        ajouterIndicateur();
        
        // Optionnel: Ajuster la vitesse en fonction du nombre de cartes
        const cartes = document.querySelectorAll('.carte-carrousel');
        const totalCartes = cartes.length;
        
        // Plus il y a de cartes, plus l'animation peut être lente
        // Ici on garde 30s par défaut, l'animation CSS gère le reste
        console.log(`📊 ${totalCartes} cartes en défilement continu`);
    }
    
    // Ajouter un indicateur de défilement continu
    function ajouterIndicateur() {
        const sectionActualites = document.querySelector('.section-actualites');
        if (sectionActualites) {
            const indicateur = document.createElement('div');
            indicateur.className = 'indicateur-auto-play';
            indicateur.innerHTML = '🔄 Défilement continu - Survol pour mettre en pause';
            sectionActualites.appendChild(indicateur);
        }
    }
    
    // Option: Arrêter l'animation si l'utilisateur clique (optionnel)
    const cartes = document.querySelectorAll('.carte-carrousel');
    cartes.forEach(carte => {
        carte.addEventListener('click', function() {
            console.log("Carte cliquée:", this.querySelector('p')?.textContent);
            // Vous pouvez ajouter une redirection ou une action ici
        });
    });
});

// Message dans la console
console.log("🚀 Carrousel infini activé - Défilement horizontal continu sans arrêt");

// ========== MESSAGE DE BIENVENUE DANS LA CONSOLE ==========
console.log("Site ISCOM Ouagadougou chargé avec succès !");
console.log("Bienvenue sur le site de l'ISCOM");

// ========== FONCTION 2: VALIDATION DU FORMULAIRE D'INSCRIPTION ==========
function initialiserFormulaireInscription() {
    const formulaire = document.getElementById('formulaire-principal');
    
    if (formulaire) {
        formulaire.addEventListener('submit', function(event) {
            let erreurs = [];
            
            // 1. Vérification du nom
            const nom = document.getElementById('nom-etudiant');
            if (nom && nom.value.trim() === '') {
                erreurs.push('Le nom est obligatoire');
                nom.style.borderColor = 'red';
            } else if (nom) {
                nom.style.borderColor = '#ddd';
            }
            
            // 2. Vérification du prénom
            const prenom = document.getElementById('prenom-etudiant');
            if (prenom && prenom.value.trim() === '') {
                erreurs.push('Le prénom est obligatoire');
                prenom.style.borderColor = 'red';
            } else if (prenom) {
                prenom.style.borderColor = '#ddd';
            }
            
            // 3. Vérification de la date de naissance
            const dateNaissance = document.getElementById('date-naissance');
            if (dateNaissance && dateNaissance.value === '') {
                erreurs.push('La date de naissance est obligatoire');
                dateNaissance.style.borderColor = 'red';
            } else if (dateNaissance) {
                dateNaissance.style.borderColor = '#ddd';
            }
            
            // 4. Vérification du téléphone
            const telephone = document.querySelector('input[name="telephone"]');
            if (telephone && telephone.value.trim() === '') {
                erreurs.push('Le numéro de téléphone est obligatoire');
                telephone.style.borderColor = 'red';
            } else if (telephone && telephone.value.length < 8) {
                erreurs.push('Le numéro de téléphone doit contenir au moins 8 chiffres');
                telephone.style.borderColor = 'red';
            } else if (telephone) {
                telephone.style.borderColor = '#ddd';
            }
            
            // 5. Vérification de l'email
            const email = document.getElementById('email-etudiant');
            const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email && email.value.trim() === '') {
                erreurs.push('L\'adresse email est obligatoire');
                email.style.borderColor = 'red';
            } else if (email && !regexEmail.test(email.value)) {
                erreurs.push('Veuillez entrer une adresse email valide');
                email.style.borderColor = 'red';
            } else if (email) {
                email.style.borderColor = '#ddd';
            }
            
            // 6. Vérification du sexe
            const sexeSelectionne = document.querySelector('input[name="sexe"]:checked');
            if (!sexeSelectionne) {
                erreurs.push('Veuillez sélectionner votre sexe');
            }
            
            // 7. Vérification de la ville
            const ville = document.getElementById('ville-etudiant');
            if (ville && ville.value === '') {
                erreurs.push('Veuillez sélectionner votre ville');
                ville.style.borderColor = 'red';
            } else if (ville) {
                ville.style.borderColor = '#ddd';
            }
            
            // Affichage des erreurs
            if (erreurs.length > 0) {
                event.preventDefault();
                alert('❌ ' + erreurs.join('\n❌ '));
            } else {
                event.preventDefault(); // Enlever cette ligne si vous avez un vrai backend
                alert('✅ Félicitations ! Votre inscription a été envoyée avec succès !\n\nUn email de confirmation vous sera envoyé prochainement.');
                // formulaire.submit(); // Décommenter si vous avez un backend
            }
        });
        
        // Validation en temps réel (au focusout)
        const champs = ['nom-etudiant', 'prenom-etudiant', 'date-naissance'];
        champs.forEach(function(idChamp) {
            const champ = document.getElementById(idChamp);
            if (champ) {
                champ.addEventListener('blur', function() {
                    if (this.value.trim() === '') {
                        this.style.borderColor = 'red';
                    } else {
                        this.style.borderColor = '#ddd';
                    }
                });
            }
        });
        
        // Confirmation de réinitialisation
        const boutonReinitialiser = document.querySelector('input[type="reset"]');
        if (boutonReinitialiser) {
            boutonReinitialiser.addEventListener('click', function(event) {
                if (!confirm('⚠️ Êtes-vous sûr de vouloir effacer tous les champs du formulaire ?')) {
                    event.preventDefault();
                }
            });
        }
    }
}

// ========== FONCTION 3: SÉLECTEUR DE NIVEAU (Tableau des frais) ==========
function initialiserSelecteurNiveau() {
    const selecteurNiveau = document.getElementById('niveau-licence');
    
    if (selecteurNiveau) {
        selecteurNiveau.addEventListener('change', function() {
            const niveau = this.value;
            const lignes = document.querySelectorAll('.tableau-frais-scolarite tbody tr');
            
            lignes.forEach(function(ligne) {
                const celluleNiveau = ligne.cells[0];
                if (celluleNiveau) {
                    const texteNiveau = celluleNiveau.textContent.trim().toLowerCase();
                    if (texteNiveau === niveau) {
                        ligne.style.backgroundColor = '#e8f5e9';
                        ligne.style.fontWeight = 'bold';
                        ligne.style.transition = 'all 0.3s';
                    } else {
                        ligne.style.backgroundColor = '';
                        ligne.style.fontWeight = '';
                    }
                }
            });
            
            // Afficher un message de confirmation
            const texteNiveau = selecteurNiveau.options[selecteurNiveau.selectedIndex].text;
            console.log(`Niveau sélectionné : ${texteNiveau}`);
        });
    }
}

// ========== FONCTION 4: ANIMATION DES CARTES ==========
function initialiserAnimationCartes() {
    const cartes = document.querySelectorAll('.bloc-programme, .carte-objectif');
    
    cartes.forEach(function(carte) {
        carte.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.transition = 'transform 0.3s ease';
            this.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
        });
        
        carte.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
        });
    });
}

// ========== FONCTION 5: MENU MOBILE ==========
function initialiserMenuMobile() {
    const entete = document.querySelector('.entete');
    
    if (window.innerWidth <= 768) {
        // Créer un bouton burger si nécessaire
        if (entete && !document.querySelector('.menu-burger')) {
            const burger = document.createElement('div');
            burger.className = 'menu-burger';
            burger.innerHTML = '☰';
            burger.style.cssText = `
                font-size: 30px;
                cursor: pointer;
                color: white;
                display: block;
                position: absolute;
                right: 20px;
                top: 20px;
            `;
            
            const navigation = document.querySelector('.entete nav');
            if (navigation) {
                navigation.style.display = 'none';
                burger.addEventListener('click', function() {
                    if (navigation.style.display === 'none') {
                        navigation.style.display = 'flex';
                        burger.innerHTML = '✕';
                    } else {
                        navigation.style.display = 'none';
                        burger.innerHTML = '☰';
                    }
                });
                entete.appendChild(burger);
            }
        }
    }
}

// ========== FONCTION 6: AFFICHER LA DATE COURANTE ==========
function afficherDateCourante() {
    const piedPage = document.querySelector('footer');
    
    if (piedPage && !document.querySelector('.date-courante')) {
        const elementDate = document.createElement('p');
        elementDate.className = 'date-courante';
        
        const aujourdhui = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        const dateFormatee = aujourdhui.toLocaleDateString('fr-FR', options);
        
        elementDate.innerHTML = `${dateFormatee}`;
        elementDate.style.marginTop = '10px';
        elementDate.style.fontSize = '12px';
        elementDate.style.opacity = '0.8';
        
        piedPage.appendChild(elementDate);
    }
}

// ========== FONCTION 7: COMPTEUR DE CARACTÈRES ==========
function initialiserCompteurCaracteres() {
    const zonesTexte = document.querySelectorAll('textarea');
    
    zonesTexte.forEach(function(zoneTexte) {
        const longueurMax = zoneTexte.getAttribute('maxlength');
        if (longueurMax) {
            const compteur = document.createElement('small');
            compteur.style.display = 'block';
            compteur.style.textAlign = 'right';
            compteur.style.color = '#666';
            zoneTexte.parentNode.insertBefore(compteur, zoneTexte.nextSibling);
            
            function mettreAJourCompteur() {
                const restant = longueurMax - zoneTexte.value.length;
                compteur.textContent = `${restant} caractères restants`;
                if (restant < 20) {
                    compteur.style.color = 'orange';
                } else {
                    compteur.style.color = '#666';
                }
            }
            
            zoneTexte.addEventListener('input', mettreAJourCompteur);
            mettreAJourCompteur();
        }
    });
}

// ========== FONCTION 8: RETOUR HAUT DE PAGE ==========
function initialiserRetourHautPage() {
    const boutonRetourHaut = document.createElement('button');
    boutonRetourHaut.innerHTML = '↑';
    boutonRetourHaut.className = 'bouton-retour-haut';
    boutonRetourHaut.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #003366;
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 24px;
        cursor: pointer;
        display: none;
        z-index: 1000;
        transition: all 0.3s;
    `;
    
    document.body.appendChild(boutonRetourHaut);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            boutonRetourHaut.style.display = 'block';
        } else {
            boutonRetourHaut.style.display = 'none';
        }
    });
    
    boutonRetourHaut.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Appeler la fonction retour haut page
initialiserRetourHautPage();

// ========== FONCTION 9: EFFET DE SURVOL SUR LES BOUTONS ==========
function initialiserEffetsBoutons() {
    const boutons = document.querySelectorAll('input[type="submit"], input[type="reset"], button');
    
    boutons.forEach(function(bouton) {
        bouton.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.2s';
        });
        
        bouton.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

initialiserEffetsBoutons();

// ========== FONCTION 10: MESSAGE DE BIENVENUE PERSONNALISÉ ==========
function afficherMessageBienvenue() {
    const heure = new Date().getHours();
    let message = '';
    
    if (heure < 12) {
        message = 'Bonjour ! ';
    } else if (heure < 18) {
        message = 'Bon après-midi ! ';
    } else {
        message = 'Bonsoir ! ';
    }
    
    console.log(`${message} Bienvenue sur le site de l'ISCOM Ouagadougou`);
}

afficherMessageBienvenue();
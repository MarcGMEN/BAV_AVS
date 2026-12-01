/**
 * Modal d'un warn avec timeout
 * @param {*} message 
 * @param {*} timeSec 
 */
function alertModalWarnTimeout(message, timeSec) {
    alertModalWarn(message);
    setTimeout(function () { closeModal() }, timeSec * 1000);
}
/**
 * modal d'un warn avec fermeture par la croix
 * @param {} message 
 */

function alertModalWarnPlus(message, plus = "") {
    alertModalWarn(message, "Plus")
}
function alertModalWarn(message, plus = "") {

    getElement('myModal' + plus).style.display = "block";

    getElement('id_bh_modal' + plus).className = "BH_MODAL_ERR";
    getElement('modalTitre' + plus).innerHTML = "Erreur";
    getElement("modalClose" + plus).innerHTML = "<i class='fa fa-times-circle size-3 close' onclick='closeModal(\"" + plus + "\")'></i>";

    getElement("modalText" + plus).innerHTML = message;

    $repr = "<input type=button value=Fermer onclick='closeModal(\"" + plus + "\")'>";
    getElement("modalAction" + plus).innerHTML = $repr;
}

/**
 * modal d'une info avec un timeout
 * @param {*} message 
 * @param {*} timeSec 
 */
function alertModalInfoTimeout(message, timeSec) {
    alertModalInfo(message);
    setTimeout(function () { closeModal() }, timeSec * 1000);
}

/**
 * modal d'une info avec fermeture par la croix
 * @param {*} message 
 */
function alertModalInfoPlus(message) {
    alertModalInfo(message, "Plus");
}
function alertModalInfo(message, plus = "") {

    getElement('myModal' + plus).style.display = "block";

    getElement('id_bh_modal' + plus).className = "BH_MODAL";
    getElement('modalTitre' + plus).innerHTML = "Information";
    getElement("modalClose" + plus).innerHTML = "<i class='fa fa-times-circle size-3 link' onclick='closeModal(\"" + plus + "\")'></i>";

    getElement("modalText" + plus).innerHTML = message;

    $repr = "<input type=button value=Fermer onclick='closeModal(\"" + plus + "\")'>";
    getElement("modalAction" + plus).innerHTML = $repr;
}

/**
 * modal d'une erreur avec fermeture par la croix
 * @param {*} message 
 */
function alertModalError(message) {
    getElement("modalClose").innerHTML = "<i class='fa fa-times-circle size-3 close' onclick='closeModal()'></i>";

    getElement('myModal').style.display = "block";

    getElement('id_bh_modal').className = "BH_MODAL_ERR";
    getElement('modalTitre').innerHTML = "Erreur";

    getElement("modalText").innerHTML = message;

}

/**
 * modal de saisie du mot de passe
 */
function alertModalPass() {
    getElement('id_bh_modal').className = "BH_MODAL";
    getElement('myModal').style.display = "block";

    getElement('modalTitre').innerHTML = "Connexion";
    getElement("modalClose").innerHTML = "<i class='fa fa-times-circle size-3 close' onclick='closeModal()'></i>";

    //getElement("modalText").innerHTML = "<h3>Connexion admin ou table ["+ipLocal+"]</h3><input type=password name=pass required>" 
    getElement("modalText").innerHTML = "<h3>Connexion Admin</h3><input type=password name=pass required>"

    $repr = "<input type=button value=Confirmer onclick='searchStyle();confirmPass();closeModal()'>";
    $repr += "&nbsp;&nbsp;&nbsp;&nbsp;<input type=button value=Annuler onclick='closeModal()'>";
    getElement("modalAction").innerHTML = $repr;
}

/**
 * fenetre de confirmatio
 * @param {} message 
 * @param {*} plus 
 */
function alertModalConfirmPlus(message, plus = '', titre = "Confirmation") {
    alertModalConfirm(message, plus, titre, "Plus");
}
function alertModalConfirm(message, plus = '', titre = "Confirmation", modal = '') {
    getElement('id_bh_modal' + modal).className = "BH_MODAL";
    getElement('myModal' + modal).style.display = "block";

    getElement('modalTitre' + modal).innerHTML = titre;

    //console.log(message);
    getElement("modalText" + modal).innerHTML = message;

    try {
        initModal(plus);
    } catch (error) {

    }
    if (modal == '') {
        document.modalForm.onsubmit = function () {
            if (plus == "Fiche" || plus == "Modif" || plus == "Nego") {
                confirmModal(plus);
            }
            else {
                searchStyle();
                confirmModal(plus);
                closeModal();
            }
            return false;
        };
    }
    else {
        document.modalFormPlus.onsubmit = function () {
            if (plus == "Fiche" || plus == "Modif" || plus == "Nego") {
                confirmModal(plus);
            }
            else {
                searchStyle();
                confirmModal(plus);
                closeModal("Plus");
            }
            return false;
        };
    }


    $repr = "<input type=submit value=Confirmer id='btnConfirmModal"+ modal+"'>";
    $repr += "&nbsp;&nbsp;&nbsp;&nbsp;<input type=button value=Fermer onclick='closeModal(\"" + modal + "\")'>";
    getElement("modalAction" + modal).innerHTML = $repr;
}

function searchStyle() {
    getElement('modalAction').innerHTML = "<img src='Images/spinner_white_tiny.gif' />";
}

function closeModal(plus = '') {
    // Get the modal
    // console.log("close Modal"+plus)
    var modal = getElement('myModal' + plus);
    modal.style.display = "none";
}

// function submitFormModal() {
//     searchStyle();
//     confirmModalForm();
//     return false;
// }

function display_getFicheVente(val) {
    console.log(val);
    if (val instanceof Object && val['obj_id'] != undefined) {
        if (val['obj_etat'] == 'VENDU' || val['obj_etat'] == 'PAYE') {

            messageVente = "<div class='alert alert-success'><b>Votre vélo numéro " + val['obj_numero'] + " a été vendu au prix de " + val['obj_prix_vente'] + " &euro;.</b> <br/>";
            messageVente += " Rendez-vous dès à présent à la soucoupe pour retirer votre chèque/argent.";
            messageVente += "<br/>Munissez-vous de : <ul>";
            messageVente += "<li>Votre reçu vendeur</li>";
            messageVente += "<li>La pièce d\'identité utilisée lors de l\'inscription</li>";
            messageVente += "<li>Le montant de la commission due (" + val['cli_taux_com'] + "% = " + val['cli_com'] + "&euro;)</li>";
            messageVente += "</ul></div>";
        } else if (val['obj_etat'] == 'RENDU') {
            messageVente = "<div class='alert alert-danger'><b>Votre vélo numéro " + val['obj_numero'] + " vous a été rendu.</b></div>";
        } else {
            messageVente = "<div class='alert alert-danger'><b>Votre vélo numéro " + val['obj_numero'] + " n\'a pas encore été vendu.<br/> Veuillez re-essayer ultérieurement.</b></div>";

            if (GetCookie('CAFFARD_BAV') || ADMIN) {
                messageVente += "<div class='alert alert-info'><div>Le prix de négo : " + val['obj_prix_nego'] + "&euro;</div>";
                messageVente += "<div> Le vendeur est : " + val['cli_nom'] + "</div>";
                messageVente += "<div >Le téléphone du vendeur " + val['cli_telephone'];
                if (val['cli_telephone_bis'] != "") {
                    messageVente += " ou " + val['cli_telephone_bis']
                }
                messageVente += "<div style='color:red'> Accessoire  : " + val['obj_accessoire'] + "</div>";
                messageVente += "</div>"
                messageVente += "</div> ";
            }
        }


        if (messageVente != "") {
            alertModalInfo(messageVente);
        }
    } else {
        alertModalInfo("Fiche introuvable..");
    }
}
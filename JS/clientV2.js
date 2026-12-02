/*
 * action lors du chargement de la page
 */

// CLIENT = valideTempsPreDepot(dateDebutClient, dateFinClient) ? "1" : "0";

function initPage() {
    // if (!CLIENT && !ADMIN && !BAV_ENCOURS && modePage != 'createTEST') {
    //     alertModalInfo("Page non accessible. "+BAV_ENCOURS+"-"+CLIENT+"-"+modePage);
    //     setTimeout(function () { goTo() }, 2000);
    // }
    if (!BAV_ENCOURS|| modePage == 'createTEST') {
        x_get_creneaux(display_allcreneaux);
    }

    if (idClient) {
        // recherche du client
        setTimeout('x_return_oneClientByIdModif(idClient, display_client)', 500);

    } else {
        goTo();
    }
}

/*
 * action lors du derchargement de la page
 */
function unloadPage() { }

function display_allcreneaux(val) {
    if (val instanceof Object) {
        var nbCre = 0;
        // var nbCreDay = [];
        for (index in val) {
            var dateLu = new Date(val[index]['cre_debut']);
            var dayCre = dateLu.getDay();
            // if (!nbCreDay[dayCre]) nbCreDay[dayCre] = 0;
            // nbCreDay[dayCre]++;
        }
        tailleCre = parseInt(100 / nbCre);
        var dayCre = -1;
        var repr = "";
        for (index in val) {

            var dateLu = new Date(val[index]['cre_debut']);
            var dayLu = dateLu.getDay();
            if (dayCre != dayLu) {
                if (dayCre != "") {
                    repr += "</div>";
                }
                repr += "Le " + getJourDate(dateLu) + " " + dateLu.getDate() + " " + getMoisDate(dateLu) + " " + dateLu.getFullYear();
                repr += " à partir de <div class='row' style='text-align:center'>";
            }
            dayCre = dayLu;
            repr += "<div class='col-sm-3 col-md-3 col-xs-3 link' ";
            repr += " id = 'cre_" + val[index]['cre_id'] + "' title = 'Fluide' ";
            repr += " onclick='updateCreneau(" + val[index]['cre_id'] + ")' ";
            repr += " style = 'border:green 1px solid;margin:7px;text-align:center;background-color:GREEN;color:WHITE' >";
            repr += val[index]['cre_debut'].substr(11, 5);
            repr += "</div > "

        }
        repr += "</div>";

    } else {
        repr += "<p>Aucun créneaux pour le moment.</p>";
    }

    getElement("creneaux").innerHTML = repr;

}

function updateCreneau(idCre) {
    // console.log("update de " + cli_id + " sur le creneau " + idCre);

    x_get_creneaux(display_allcreneaux);
    var tabCli = {};
    tabCli['cli_id'] = cli_id;
    tabCli['cli_id_cre'] = idCre;
    tabCli['cli_id_modif'] = idClient

    x_action_updateClient(tabToString(tabCli), display_fin_modif_creneau);
}

function display_fin_modif_creneau(val) {

    x_get_count_creneaux_for_fiche(numeroCreneau, display_creneau_client);

    setTimeout("display_sonCreneau(" + val['cli_id_cre'] + ")", 500);

}

function display_sonCreneau(id) {
    if (id != 0 && getElement("cre_" + id)) {
        getElement("cre_" + id).style.filter = "brightness(1.5)";
        // getElement("cre_" +id).title = "Votre créneau.";
        getElement("cre_" + id).innerHTML += "<b> ✓ </b>";
        getElement("cre_" + id).innerHTML += "<i>" + tabCreneau[id] + "</i>";
    }
}
/**
 *  affichage des infos client
 */
function display_client(val) {
    // console.log(val);
    if (val instanceof Object) {

        // formulaire et span
        display_formulaire(val, document.clientForm);

        cli_id = val['cli_id'];

        // recherche des fiches de dépots
        var tabSel = {
            "obj_id_vendeur": val['cli_id']
        };
        x_return_fiches(tri, sens, tabToString(tabSel), display_fiches_depot);

        // recherche des fiches achats
        var tabSelA = {
            "obj_id_acheteur": val['cli_id']
        };
        x_return_fiches(tri, sens, tabToString(tabSelA), display_fiches_achat);
        setTimeout("display_sonCreneau(" + val['cli_id_cre'] + ")", 500);
        //display_sonCreneau(val['cli_id_cre']);

    } else {
        goTo(null, null, null, "Client inconnue.");
    }
}

function unloadPage() { }

// que faire en cas de changement de saisie
function pageSaisie() {
    // // if (startSaisie) {
    // //     document.clientForm.buttonValideFiche.disabled = false;
    // // } else {
    // //     document.clientForm.buttonValideFiche.disabled = true;
    // }
}

// ***********************************************************
// ***********************************************************
// *****CLIENT
// ***********************************************************
// ***********************************************************
/**
 * Action en submit de form si valide
 */
function submitFormClient() {
    if (modePage == 'modif') {
        var tabCli = recup_formulaire(document.clientForm, 'cli');
        x_action_updateClient(tabToString(tabCli), display_fin_modif);
    }
    return false;
}

// fin de modif, on relance la page
function display_fin_modif(val) {
    setStartSaisie(false);
    if (val instanceof Object) {
        goToPOST("clientV2.php", "", val['cli_id_modif'], "");
    } else if (val) {
        alertModalWarnTimeout(val, 2);
    }
}

/**
 * lors de la sortie du champ mel, on recherche si le mel existe
 * s'il existe avec un autre id, on le marque...
 */
function display_infoClientVendeur(val) {
    // console.log(val);
    if (val && val['cli_id'] != document.clientForm.cli_id.value) {
        alertModalWarn("Mel deja connu pour :" + val['cli_nom']);
        x_return_oneClient(document.clientForm.cli_id.value, display_client);
    } else { }
}

/**
 * retour verification, si id !=, message erreur et recharge de la fiche d'origine
 * @param  val 
 */
function display_infoClientVendeurName(val) {
    // console.log("display_infoClientVendeurName ");
    // console.log(val);
    if (val['cli_id'] && val['cli_id'] != document.clientForm.cli_id.value) {
        alertModalWarn("Nom deja connu [" + val['cli_id_modif'] + "].");
        x_return_oneClient(document.clientForm.cli_id.value, display_client);
    } else { }
}

// ***********************************************************
// ***********************************************************
// *****FiCHES
// ***********************************************************
// ***********************************************************
var tri = "obj_numero";
var sens = "asc";
var selection = "*";
var tabSel = new Array();

// affichage des fiche de depot
function display_fiches_depot(val) {
    var total = display_fiches(val, 'fiches');
    // console.log(total);
    // console.log(getElement('aideImpression').className.includes('maskMobile'));
    if (total == 1) {
        getElement('aideImpression').style.display = 'block';
    }

    if (sens == "asc") {
        classSort = "sortUp";
    } else {
        classSort = "sortDown";
    }
    var triS = tri.replace("obj_", "tri_");
    // getElement(triS).className = classSort;
}

// affichage de fiche achats
function display_fiches_achat(val) {
    display_fiches(val, 'fichesA');
}

var numeroCreneau = 0;
// affichage tableau
function display_fiches(val, idElement) {
    // console.log(val);
    var total = 0;
    var aimprimer = 0;
    // var repr = "<table width='100%' spacing=0>";
    var repr = "";
    repr += "<div class='row' >";
    for (index in val) {
        if (!isNaN(index)) {
            if (val[index]['obj_numero'] < 5000) {
                repr += "<div  class='col-lg-2 col-md-3 col-sm-6 col-xs-12' >";
                if (CLIENT || modePage == 'createTEST') {
                    repr += "<div class=link0 onclick='modifierFiche(" + val[index]['obj_id'] + "," + val[index]['obj_numero'] + ")'>";
                }
                else {
                    repr += "<div >";
                }
                repr += compoFiche(val, "", false, false, idElement == "fiches" ? true : false);
                /*repr += "<div class='col-sm-5 col-md-5 col-xs-12 tabl0'>";
                repr += "<div class='col-sm-6 col-md-6 col-xs-6 tit-cen'>";
                repr += val[index]['obj_numero'];
                repr += "</div>";
                repr += "<div class='col-sm-6 col-md-6 col-xs-6'>";
                repr += val[index]['obj_type'];
                repr += "</div>";
                // repr += "<div class='col-sm-1 col-md-1 col-xs-1 maskmobile'>";
                // repr += val[index]['obj_public'];
                // repr += "</div>";
                repr += "<div class='col-sm-2 col-md-2 col-xs-2'>";
                repr += val[index]['obj_marque'] + " " + val[index]['obj_modele'];
                repr += "</div>";
                repr += "<div class='col-sm-2 col-md-2 col-xs-2 maskMobile'>";
                repr += val[index]['obj_couleur'];
                repr += "</div>";
                repr += "<div class='col-sm-2 col-md-2 col-xs-2'>";
                if (val[index]['obj_prix_vente'] == 0) {
                    repr += "<span style='color:orange'>" + val[index]['obj_prix_depot'] + "</span>";
                } else {
                    repr += val[index]['obj_prix_vente'];
                }
                repr += "</div>";
                */
                // repr += "<hr class='col-sm-3 col-md-3 col-xs-3'>";
                // if (idElement == "fiches") {
                //     switch (val[index]['obj_etat']) {
                //         case "CONFIRME":
                //             repr += "A déposer";
                //             break;
                //         case "STOCK":
                //             repr += "Non vendu";
                //             break;
                //         case "VENDU":
                //             repr += "Vendu";
                //             break;
                //         case "RENDU":
                //             repr += "Restitué";
                //             break;
                //         case "PAYE":
                //             repr += "Vendu et argent remis";
                //             break;
                //     }
                // } else {

                // }
                repr += "</div>";
                repr += "<div class='col-xl-12 col-md-12 col-sm-12 col-xs-12 tabAction'>";
                if (val[index]['obj_etat'] == 'CONFIRME' && idElement == "fiches") {
                    if (CLIENT || modePage == 'createTEST') {
                        repr += "<span title='Modifier'  onclick='modifierFiche(" + val[index]['obj_id'] + "," + val[index]['obj_numero'] + ")' class='linkASCII' >&nbsp;✎&nbsp;</span > ";
                    }
                    repr += "<span title='Supprimer' onclick='supprimerFiche(" + val[index]['obj_id'] + "," + val[index]['obj_numero'] + ")' class='linkASCII' >&nbsp;❌&nbsp;</span>";
                    // repr += "<span title='Imprimer' onclick='imprimeFiche(" + val[index]['obj_id'] + "," + val[index]['obj_numero'] + ")' class='linkASCII' style='font-size:1.5em'>&nbsp;📇</span>";
                    repr += "<span title='Imprimer'><a href='../out/PDF/fiche_depot_" + val[index]['obj_numero'] + ".pdf' class='linkASCII' target='blank' >&nbsp;📇&nbsp;</a></span>";
                    // repr += "<span title='Coupon dépôt' class='linkASCII' onclick='afficheCoupon(\""+val[index]['obj_numero']+"\",\"coupon_depot_mobile\")' >&nbsp;<img src='Images/coupon.png' height=20px/></span>";
                    aimprimer = 1;
                }
                else {
                    repr += "<span class='linkASCII'>&nbsp;</span>";
                }
                repr += "</div>";
                repr += "<div class='col-sm-12 col-md-12 col-xs-12'><hr/></div>";
                repr += "</div>";

                total = total + 1;

                if (numeroCreneau == 0 && parseInt(val[index]['obj_numero']) >= parseInt(BASE_INFO) && idElement == "fiches") {
                    numeroCreneau = val[index]['obj_numero'];
                    // console.log("maj snumeroCreneau "+BASE_INFO+":"+numeroCreneau);
                }
            }
        }
    }
    repr += "</div>"; // fin row
    // repr += "</table>";
    getElement(idElement).innerHTML = repr;
    // console.log("numeroCreneau :"+numeroCreneau);
    if (numeroCreneau > 0) {
        x_get_count_creneaux_for_fiche(numeroCreneau, display_creneau_client);
    }
    return aimprimer;
}

var tabCreneau = [];

function display_creneau_client(val) {
    //console.log("display_creneau_client");
    // console.log(val);

    tabCreneau = [];
    var etatPlus = "";
    for (numCre in val) {
        if (numCre != "numero_deb") {
            var charge = parseInt(val[numCre]['cpt'] * 100 / val[numCre]['max_nb']);
            var color = "Green";
            var colorText = "White";
            var etat = "";
            etatPlus = etat;
            if (charge > 60) {
                color = 'orange'
                colorText = "black";
                etat = "Chargé";
                etatPlus = etat;
            }
            if (charge > 80) {
                color = 'RED'
                etat = "Forte attente";
                etatPlus = etat + "<br/><b>Merci de changer de créneau.</b>"
            }

            tabCreneau[numCre] = etatPlus;

            var divCre = getElement("cre_" + numCre);
            divCre.title = etat;
            divCre.style.backgroundColor = color;
            divCre.style.color = colorText;
        }

    }
}

/** impression de la fiche */
function imprimeFiche(id, numero) {

    alertModalInfo("Génération de la fiche " + numero + " au format PDF  <b>pour l'imprimer.<br/>Pensez a renseigner votre CNI, dater et signer la fiche. </b> <img src='Images/spinner_white_tiny.gif' />.");
    x_action_makePDF(id, display_openPDF);
    x_add_counter_action("clientV2.php", "imprime_fiche", "", display_rien);

}

function afficheCoupon(eti0, nameCoupon) {
    x_action_makeA4Coupons(eti0, eti0, 0, nameCoupon, '', 0, display_fileHTML);
}

function display_fileHTML(val) {
    alertModalInfo(val);
}
/**
 * tri des colonnes */

function triColonne(col) {
    if (col == tri) {
        if (sens == "asc") {
            sens = "desc";
        } else {
            sens = "asc";
        }
    } else {
        sens = "asc";
    }

    var triS = col.replace("obj_", "tri_");
    getElement(triS).className = "sortable";
    tri = col

    var tabSel = {
        "obj_id_vendeur": document.clientForm.cli_id.value
    };

    //console.log("appel fiches vente", tabSel);
    x_return_fiches(tri, sens, tabToString(tabSel), display_fiches_depot);

    var tabSelA = {
        "obj_id_acheteur": document.clientForm.cli_id.value
    };
    //console.log("appel fiches achat ", tabSelA);
    x_return_fiches(tri, sens, tabToString(tabSelA), display_fiches_achat);


}

/**
 * Ajout d'un depot
 * @param  cli_id_mod 
 */
function addDepot(cli_id_mod) {

    if (valideTempsPreDepot(dateDebutClient, dateFinClient) || modePage == 'createTEST' ) {

        var tabData = {
            "cli_id_modif": cli_id_mod,
            'obj_numero': ""
        };
        x_get_publiHtml(tabToString(tabData), 'modal_create_fiche.html', display_messageConfirm);
        x_add_counter_action("clientV2.php", "add_fiche", "", display_rien);
    }
    else {
        new Date().toLocaleString
        alertModalInfo("Pré-dépôt cloturé : " + dateFinClient.toLocaleString());
        setTimeout("location.reload()", 1000);
    }

}

function supprimerFiche(id, numero) {
    var tabObj = []
    tabObj['obj_id'] = id;
    tabObj['obj_numero'] = numero;

    // creation du message de confirmation de la suppression
    x_get_publiHtml(tabToString(Object.assign({}, tabObj)), 'modal_confirm_supp.html', display_messageConfirmSupp);
    return false;
}
/**
 * affchage du modal de suppression avec attente de confirmation
 * la confirmation est géré par ConfirmModal option Supp
 * @param  mess 
 */
function display_messageConfirmSupp(mess) {
    alertModalConfirm(mess, 'Supp', "Suppression du depot");
}

function modifierFiche(id, numero) {
    if (valideTempsPreDepot(dateDebutClient, dateFinClient) || modePage == 'createTEST') {
        var tabObj = []
        tabObj['obj_id'] = id;
        tabObj['obj_numero'] = numero;
        x_get_publiHtml(tabToString(Object.assign({}, tabObj)), 'modal_create_fiche.html', display_messageConfirmModif);
        setTimeout('x_return_oneFiche(' + id + ', modalModifFiche)', 200);
    }
    else {
        new Date().toLocaleString
        alertModalInfo("Pré-dépôt cloturé : " + dateFinClient.toLocaleString());
        setTimeout("location.reload()", 1000);
    }


}

function modalModifFiche(val) {
    // creation du message de confirmation de la suppression
    display_formulaire(val, document.modalForm);
    return false;
}

/**
 * affchage du modal de suppression avec attente de confirmation
 * la confirmation est géré par ConfirmModal option Supp
 * @param  mess 
 */
function display_messageConfirmModif(mess) {
    alertModalConfirm(mess, 'Modif', "Modification du vélo");
}

// confimr ajout
function display_messageConfirm(mess) {c
    alertModalConfirm(mess, 'Fiche', "Ajouter un vélo");
}

/**click sur btn cofirm de modalFiche */
function confirmModal(plus) {

    // revoir les droits CLIENT

    if (plus == "Fiche") {
        var tabObj = recup_formulaire(document.modalForm, 'obj');
        // tabObj['obj_marque'] = document.modalForm.elements.namedItem('obj_marque_' + idRamdom).value;
        // delete tabObj['obj_marque_' + idRamdom];
        var tabCli = [];
        tabCli['cli_id'] = document.clientForm.cli_id.value;
        var tabData = Object.assign({}, tabObj, tabCli);

        if (parseInt(tabData['obj_prix_depot']) > 3000) {
            alertModalInfoPlus("Vous déposez un vélo de plus de 3000, sachez que nous n'avons jamais vendu de vélo superieur à ce prix.")
        }

        if (parseInt(tabData['obj_prix_nego']) > parseInt(tabData['obj_prix_depot'])) {
            alertModalWarnPlus("Le prix de négociation [" + parseInt(tabData['obj_prix_nego']) + " est supérieur au prix du dépot [" + parseInt(tabData['obj_prix_depot']) + "].")
        }
        else {
            x_action_createFiche(tabToString(tabData), display_fin_create);
            closeModal();
        }

    } else if (plus == "Supp") {
        var tabObj = recup_formulaire(document.modalForm, 'obj');
        x_action_deleteFiche(tabObj['obj_id'], display_fin_create);
        x_add_counter_action("clientV2.php", "delete_fiche", "", display_rien);
    } else if (plus == "Modif") {
        var tabObj = recup_formulaire(document.modalForm, 'obj');
        var tabData = Object.assign({}, tabObj);
        if (parseInt(tabData['obj_prix_depot']) > 3000) {
            alertModalInfoPlus("Vous déposez un vélo de plus de 3000, sachez que nous n'avons jamais vendu de vélo superieur à ce prix.")
        }

        if (parseInt(tabData['obj_prix_nego']) > parseInt(tabData['obj_prix_depot'])) {
            alertModalWarnPlus("Le prix de négociation [" + parseInt(tabData['obj_prix_nego']) + " est supérieur au prix du dépot [" + parseInt(tabData['obj_prix_depot']) + "].")
        }
        else {
            x_action_updateFiche(tabToString(tabData), display_fin_create);
            x_add_counter_action("clientV2.php", "update_fiche", "", display_rien);
            closeModal();
        }

    }
}

function display_fin_create(val) {
    console.log("display_fin_create", val);
    if (val == 1 || val instanceof Object) {
        if (val instanceof Object) {
            if (val['modif_fiche'] == 1) {
                imprimeFiche(val['obj_id'], val['obj_numero']);
            }
        }
        var tabSel = {
            "obj_id_vendeur": document.clientForm.cli_id.value
        };
        x_return_fiches(tri, sens, tabToString(tabSel), display_fiches_depot);
    } else {
        alertModalError(val);
    }
}
/** MODAL */
/** MODAL */
/** MODAL */
function initModal(plus) {
    if (plus == "Fiche" || plus == "Modif") {
        // creation des listes des choix type, public et patiqye
        x_return_enum('bav_objet', 'obj_type', display_list_type);
        x_return_enum('bav_objet', 'obj_public', display_list_public);
        x_return_enum('bav_objet', 'obj_pratique', display_list_pratique);

        // recuperation de la liste des marques
        x_return_list_marques(display_list_marques);
        x_return_list_tailles(display_list_tailles);
    }
}

function display_list_type(val) {
    display_list_select(val, 'obj_type', document.modalForm);
}
/*
 * affichage de la liste de pratique possible
 */
function display_list_pratique(val) {
    display_list_select(val, 'obj_pratique', document.modalForm);
}
/*
 * affichage de la liste de public possible
 */
function display_list_public(val) {
    display_list_select(val, 'obj_public', document.modalForm);
}

function display_list_marques(val) {
    var list = getElement("listMarques");
    for (index in val) {
        list.appendChild(new Option(val[index], val[index]));
    }
}

function display_list_tailles(val) {
    var list = getElement("listTailles");
    list.innerHTML = "";
    for (index in val) {
        list.appendChild(new Option(val[index], val[index]));
    }
}

function display_list_modeles(val) {
    var list = getElement("listModeles");
    list.innerHTML = "";
    for (index in val) {
        list.appendChild(new Option(val[index], val[index]));
    }
}
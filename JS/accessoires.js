var tabEtat = ['Déposé', 'A restituer', 'Restitué'];
var tabAction = ['Déposer', 'A restituer', 'Restituer'];
var tabClass = ['CONFIRME', 'STOCK', 'VENDU'];

var etatVue = [];
function initPage() {
	if (ADMIN || GetCookie('CAFFARD_BAV')) {
		initForm();
		getElement('numFicAcc') ? getElement('numFicAcc').focus() : null;

		if (modePage == "") {
			etatVue[1] = tabEtat[1];
			etatVue[0] = tabEtat[0];
		}
		x_return_allAccessoires(display_accessoires);

		reloadPage();
	} else {
		goTo();
	}
}

function reloadPage() {
	// reload automatique de la page toutes les 5 secondes pour mise à jour des accessoires
	setTimeout('reloadPage()', 5 * 1000);
	x_return_allAccessoires(display_accessoires)
}

function getNextAction(value) {
	const index = tabEtat.indexOf(value);

	// Vérifie si la valeur existe et n'est pas le dernier élément
	if (index === -1 || index === tabEtat.length - 1) {
		return ""; // ou null selon votre besoin
	}

	return tabAction[index + 1];
}
function getPrecAction(value) {
	const index = tabEtat.indexOf(value);

	// Vérifie si la valeur existe et n'est pas le dernier élément
	if (index === -1 || index === 0) {
		return ""; // ou null selon votre besoin
	}

	return tabAction[index - 1];
}


function filtreSuivi() {
	etatVue = [];
	if (getElement('etat0') && getElement('etat0').checked) {
		etatVue[0] = tabEtat[0];
	}
	if (getElement('etat1').checked) {
		etatVue[1] = tabEtat[1];
	}
	if (getElement('etat2').checked) {
		etatVue[2] = tabEtat[2];
	}
	x_return_allAccessoires(display_accessoires);
}

function searchAccessoire(numFiche) {
	// console.log("searchAccessoire", numFiche);
	x_return_oneAccessoireByNumero(numFiche, display_accessoire);
}

function addAccessoire(num) {
	var dataAccessoire = recup_formulaire(searchFormAccessoire, 'acc');
	dataAccessoire['acc_etat'] = tabEtat[0];
	dataAccessoire['acc_numero'] = num;

	selectedItems.forEach((item, idx) => {
		dataAccessoire['acc_commentaire'] += (dataAccessoire['acc_commentaire'] ? ", " : "") + item.label;
	});	

	x_action_createAccessoire(tabToString(dataAccessoire), display_finCreate);
}

function display_finCreate(val) {
	initForm();
	getElement('numFicAcc').focus();
	x_return_allAccessoires(display_accessoires);
}

function initForm() {
	// getElement('acc_etat_prec').style.display = 'none';
	getElement('acc_etat_next') ? getElement('acc_etat_next').style.display = 'none' : null;
	getElement('acc_etat_nextM') ? getElement('acc_etat_nextM').style.display = 'none' : null;
	getElement('acc_etat') ? getElement('acc_etat').style.display = 'none' : null;
	getElement('acc_etatM') ? getElement('acc_etatM').style.display = 'none' : null;
	getElement('acc_commentaire') ? getElement('acc_commentaire').disabled = true : null;
	getElement('acc_modif') ? getElement('acc_modif').style.display = 'none' : null;
	getElement('acc_modifM') ? getElement('acc_modifM').style.display = 'none' : null;
	getElement('acc_reset') ? getElement('acc_reset').style.display = 'none' : null;
	getElement('acc_resetM') ? getElement('acc_resetM').style.display = 'none' : null;
	var val = []
	val['acc_etat_next'] = "";
	val['acc_etat'] = "";
	val['acc_etat_nextM'] = "";
	val['acc_etatM'] = "";
	val['acc_commentaire'] = "";
	val['numFicAcc'] = "";
	if (document.searchFormAccessoire) {
		display_formulaire(val, searchFormAccessoire);
	}
	selectedItems = [];
	renderBlocks();	
	console.log("fin initForm");
}

function display_accessoire(val) {
	getElement('acc_commentaire').disabled = false;

	if (val) {
		var classEtat = '';
		// console.log(val[i]['acc_etat'], indexEtat,tabEtat.length)
		//  var indexEtat = 0;
		//  var classEtatN="";
		//  var classEtatP="";
		//  indexEtat = tabEtat.indexOf(val['acc_etat']);
		//  if (indexEtat > 0) {
		//  	classEtatP = tabClass[indexEtat-1];
		//  }
		//  if (indexEtat != tabEtat.length - 1) {
		//  	classEtatN = tabClass[indexEtat+1];
		//  }

		// val['acc_etat_prec'] = getPrecAction(val['acc_etat']);
		// getElement('acc_etat_prec').style.display = 'inline';
		// getElement('acc_etat_prec').className+=" "+classEtatP;
		// if (val['acc_etat_prec'] == "") {
		// 	getElement('acc_etat_prec').style.display = 'none';
		// }

		// val['acc_etat_next'] = getNextAction(val['acc_etat']);
		// getElement('acc_etat_next').style.display = 'inline';
		// getElement('acc_etat_next').className+=" "+classEtatN;
		// if (val['acc_etat_next'] == "") {
		// 	getElement('acc_etat_next').style.display = 'none';
		// }
		getElement('acc_etat_next') ? getElement('acc_etat_next').style.display = 'none' : null;
		getElement('acc_etat_nextM') ? getElement('acc_etat_nextM').style.display = 'none' : null;
		getElement('acc_modifM') ? getElement('acc_modifM').style.display = 'none' : null;
		getElement('acc_modif') ? getElement('acc_modif').style.display = 'none' : null;
		getElement('acc_commentaire').disabled = true;
		if (val['acc_etat'] == tabEtat[0]) {
			getElement('acc_modifM') ? getElement('acc_modifM').style.display = 'inline' : null;
			getElement('acc_modif') ? getElement('acc_modif').style.display = 'inline' : null;
			getElement('acc_commentaire').disabled = false;
		}
		getElement('acc_resetM') ? getElement('acc_resetM').style.display = 'inline' : null;
		getElement('acc_reset') ? getElement('acc_reset').style.display = 'inline' : null;

		val['acc_commentaire'].split(",")
			.map((part) => part.trim())
			.filter(Boolean) // Ignore les entrées vides ("", espaces seuls, virgules en trop)
			.forEach((label) => {
				if (!alreadySelected(label)) {
					const isCustom = !CATALOG.some((c) => normalize(c) === normalize(label));
					selectedItems.push({ label, isCustom });
				}
			});
		val['acc_commentaire'] = "";
		display_formulaire(val, searchFormAccessoire);
		renderBlocks();
		if (!getElement('acc_commentaire').disabled ) {
			renderSuggestions();
		}
		getElement('numFicAcc').value=val['acc_numero'];
		getElement('acc_commentaire').focus();
	}
	else {
		getElement('acc_modif').style.display = 'none';
		getElement('acc_reset').style.display = 'inline';
		var val = [];
		val['acc_etat_next'] = "Déposer";
		val['acc_etat_nextM'] = "Déposer";

		getElement('acc_etat_next') ? getElement('acc_etat_next').style.display = 'inline' : null;
		getElement('acc_etat_nextM') ? getElement('acc_etat_nextM').style.display = 'inline' : null;
		getElement('acc_etat_next') ? getElement('acc_etat_next').className += " " + tabClass[0] : null;
		getElement('acc_etat_nextM') ? getElement('acc_etat_nextM').className += " " + tabClass[0] : null;
		// val['acc_etat_prec'] = "";
		// getElement('acc_etat_prec').style.display = 'none';
		val['acc_etat'] = "";
		val['acc_etatM'] = "";
		getElement('acc_etat') ? getElement('acc_etat').style.display = 'none' : null;
		getElement('acc_etatM') ? getElement('acc_etatM').style.display = 'none' : null;
		val['acc_commentaire'] = "";
		display_formulaire(val, searchFormAccessoire);
		selectedItems=[];
		renderBlocks();
		renderSuggestions();	
		getElement('acc_commentaire').focus();
	}

}

function cghtEtat(value, num, viaForm=true) {

	const etat = tabEtat[tabAction.indexOf(value)];
	if (etat == tabEtat[0] && viaForm) {
		addAccessoire(num);
	}
	else {
		console.log('non bascule sur ', etat)
		x_action_chgtEtatAccessoire(num, etat, reloadAccessoires);
	}

}

function reloadAccessoires(val) {
	x_return_allAccessoires(display_accessoires);
}	

function updateAcc(num) {
	var dataAccessoire = recup_formulaire(searchFormAccessoire, 'acc');
	dataAccessoire['acc_numero'] = num;
	selectedItems.forEach((item, idx) => {
		dataAccessoire['acc_commentaire'] += (dataAccessoire['acc_commentaire'] ? ", " : "") + item.label;
	});
	x_action_createAccessoire(tabToString(dataAccessoire), display_finCreate);

}

function display_accessoires(val) {
	console.log(val);
	var repr = "<div class='row'>";
	var nbAccVue = 0;
	var nbAcc = 0;

	if (val instanceof Object) {
		for (i in val) {
			nbAcc++;
			var indexEtat = 0;
			indexEtat = tabEtat.indexOf(val[i]['acc_etat']);
			indexEtatVue = etatVue.indexOf(val[i]['acc_etat']);

			if (etatVue.length == 0 || indexEtatVue != -1) {
				nbAccVue++;
				var classEtat = '';
				// console.log(val[i]['acc_etat'], indexEtat,tabEtat.length)
				classEtat = tabClass[indexEtat];
				repr += "<div class='col-xs-6 col-sm-4 col-md-4' > "
				repr += "  <div class='fiche " + classEtat + "' > ";
				repr += "     <div class='titreFiche' onclick='searchAccessoire("+ val[i]['acc_numero'] + ") '>" + val[i]['acc_numero'] + "</div>";
				if (indexEtat != tabEtat.length - 1 && modePage == "gestion") {
					repr += "  <div onclick='cghtEtat(\"" + tabAction[indexEtat + 1] + "\"," + val[i]['acc_numero'] + ", false) ' ";
					repr += "   title='Basculer vers " + tabEtat[indexEtat + 1] + "'>";
				}
				else {
					repr += "  <div title='" + tabEtat[indexEtat] + "'>";
				}
				repr += "     <div>&nbsp;" + val[i]['acc_commentaire'] + "</div>";
				repr += "     <div class=titrow>Vélo : " + val[i]['obj_marque'] + "</div>";
				repr += "  </div>";
				repr += "  </div>";
				// repr += tabEtat[indexEtat];
				if (indexEtat > 0 && modePage == "gestion") {
					var classEtatPrec = tabClass[indexEtat - 1];

					repr += "<div class='tittab link0 " + classEtatPrec + "' ";
					repr += " onclick='cghtEtat(\"" + tabAction[indexEtat - 1] + "\"," + val[i]['acc_numero'] + ", false)' >";
					repr += " Retour vers : " + tabEtat[indexEtat - 1] + "</div>";
				}
				else if (indexEtat != tabEtat.length - 1 && modePage == "gestion") {
					repr += "<div class='tittab link0 error' ";
					repr += " onclick='deleteAccessoire(" + val[i]['acc_numero'] + ")' >Supprimer</div>";
				}
				else {
					repr += "<div class='tittab'>&nbsp;</div> ";
				}
				repr += "</div>";
			}

		}
	}
	repr += "</div>";

	if (getElement('nbAcc')) {
		if (nbAccVue == nbAcc) {
			getElement('nbAcc').innerHTML = nbAccVue;
		}
		else {
			getElement('nbAcc').innerHTML = nbAccVue + "/" + nbAcc;
		}
	}

	getElement('Accessoires').innerHTML = repr;
}

function deleteAccessoire(num) {
	x_action_deleteAccessoire(num, reloadAccessoires);
}

// autocomplete for accessories input

	const inputBox = document.getElementById("inputBox");
    const freeInput = document.getElementById("acc_commentaire");
    const suggestionsList = document.getElementById("suggestionsList");
    const wrapper = document.getElementById("autocomplete");

    let selectedItems = []; // { label: string, isCustom: boolean }
    let filteredSuggestions = [];
    let activeIndex = -1;

    function normalize(str) {
      return str.trim().toLowerCase();
    }

    function alreadySelected(label) {
      const target = normalize(label);
      return selectedItems.some((item) => normalize(item.label) === target);
    }

    function addItem(rawLabel) {
      const label = rawLabel.trim();
      if (!label) return;

      if (!alreadySelected(label)) {
        const isCustom = !CATALOG.some((c) => normalize(c) === normalize(label));
        selectedItems.push({ label, isCustom });
        renderBlocks();
      }

      freeInput.value = "";
      activeIndex = -1;
      renderSuggestions();
      freeInput.focus();
    }

    function removeItem(index) {
      selectedItems.splice(index, 1);
      renderBlocks();
      renderSuggestions();
      freeInput.focus();
    }

    function renderBlocks() {
      // Supprime les anciens blocs tout en conservant freeInput
      inputBox.querySelectorAll(".tag-block").forEach((el) => el.remove());

      selectedItems.forEach((item, idx) => {
        const block = document.createElement("span");
        block.className = `tag-block${item.isCustom ? " custom" : ""}`;
        block.textContent = item.label;

		if (!getElement('acc_commentaire').disabled ) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tag-remove";
        btn.setAttribute("aria-label", `Supprimer ${item.label}`);
        btn.textContent = "×";
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          removeItem(idx);
        });

        block.appendChild(btn);
		}
        inputBox.insertBefore(block, freeInput);
      });
    }

    function renderSuggestions() {
      const query = normalize(freeInput.value);
      filteredSuggestions = CATALOG.filter(
        (option) => !alreadySelected(option) && normalize(option).includes(query)
      );

      suggestionsList.innerHTML = "";

      if (filteredSuggestions.length === 0) {
        suggestionsList.classList.remove("open");
        activeIndex = -1;
        return;
      }

      filteredSuggestions.forEach((option, idx) => {
        const li = document.createElement("li");
        li.className = `suggestion-item${idx === activeIndex ? " active" : ""}`;
        li.setAttribute("role", "option");
        li.textContent = option;

        const hint = document.createElement("span");
        hint.className = "badge-hint";
        hint.textContent = "Suggestion";
        li.appendChild(hint);

        li.addEventListener("mousedown", (e) => {
          // mousedown évite la perte de focus avant la sélection
          e.preventDefault();
          addItem(option);
        });

        suggestionsList.appendChild(li);
      });

      suggestionsList.classList.add("open");
    }

    inputBox.addEventListener("click", () => freeInput.focus());

    freeInput.addEventListener("input", () => {
      activeIndex = -1;
      renderSuggestions();
    });

    freeInput.addEventListener("focus", renderSuggestions);

    freeInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (filteredSuggestions.length > 0) {
          activeIndex = (activeIndex + 1) % filteredSuggestions.length;
          renderSuggestions();
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (filteredSuggestions.length > 0) {
          activeIndex =
            (activeIndex - 1 + filteredSuggestions.length) % filteredSuggestions.length;
          renderSuggestions();
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (activeIndex >= 0 && filteredSuggestions[activeIndex]) {
          addItem(filteredSuggestions[activeIndex]);
        } else if (freeInput.value.trim()) {
          // Saisie libre
          addItem(freeInput.value);
        }
      } else if (e.key === "Backspace" && !freeInput.value && selectedItems.length > 0) {
        removeItem(selectedItems.length - 1);
      } else if (e.key === "Escape") {
        suggestionsList.classList.remove("open");
        activeIndex = -1;
      }
    });

    document.addEventListener("click", (e) => {
      if (!wrapper.contains(e.target)) {
        suggestionsList.classList.remove("open");
        activeIndex = -1;
      }
    });



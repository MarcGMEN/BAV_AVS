<script>
	const CATALOG = [
		"Roue", 
		"Garde Boue", 
		"Pneu",
		"Chambre à air", 
		"Batterie",
		"Clé VAE",
		"Eclairage",
		"Pompe",
		"Panier",
		"Saccoche",
		"Selle",
		"Guidon",
		"Chaussure",
		"Siege enfant",
		"Casque",
		"Pédales", 
		"Cassette et/ou chaîne",
		"Autres"
	];
</script>
<style>
	.autocomplete-wrapper {
		position: relative;
		max-width: 520px;
		font-family: system-ui, -apple-system, sans-serif;
	}

	.input-box {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 6px;
		min-height: 44px;
		padding: 6px 10px;
		border: 1px solid #cbd5e1;
		border-radius: 8px;
		background: #fff;
		cursor: text;
	}

	.input-box:focus-within {
		border-color: #2563eb;
		box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
	}

	.tag-block {
		display: inline-flex;
		align-items: center;
		gap: 3px;
		padding: 2px 5px;
		border-radius: 4px;
		background: #eff6ff;
		color: #1e40af;
		font-weight: 500;
	}

	.tag-block.custom {
		background: #f1f5f9;
		color: #0f172a;
		border: 1px dashed #94a3b8;
	}

	.tag-remove {
		border: none;
		background: transparent;
		color: inherit;
		font-size: 15px;
		line-height: 1;
		cursor: pointer;
		padding: 0 2px;
	}

	.tag-remove:hover {
		opacity: 0.7;
	}

	.free-input {
		flex: 1 1 140px;
		min-width: 120px;
		border: none;
		outline: none;
		font-size: 14px;
		padding: 4px 2px;
		background: transparent;
	}

	.suggestions-list {
		position: absolute;
		top: calc(100% + 4px);
		left: 0;
		right: 0;
		z-index: 20;
		margin: 0;
		padding: 2px 0;
		list-style: none;
		border: 1px solid #cbd5e1;
		border-radius: 8px;
		background: #fff;
		box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
		max-height: 150px;
		overflow-y: auto;
		display: none;
	}

	.suggestions-list.open {
		display: block;
	}

	.suggestion-item {
		padding: 4px 6px;
		cursor: pointer;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.suggestion-item:hover,
	.suggestion-item.active {
		background: #eff6ff;
		color: #1d4ed8;
	}

	.badge-hint {
		font-size: 11px;
		color: #64748b;
	}
</style>
<?php
$jsFile = 'JS/accessoires.js';
// filemtime() renvoie le timestamp de la dernière modification du fichier
$version = file_exists($_SERVER['DOCUMENT_ROOT'] . $jsFile) ? filemtime($_SERVER['DOCUMENT_ROOT'] . $jsFile) : time();
?>
<h2>Gestion des accessoires.</h2>

<? if ($GET_modePage == "gestion") { ?>
	<form action="#" name="searchFormAccessoire" onSubmit="return false;">
		<div class="row">
			<div class="col-sm-2 col-xs-5 ">
				<input type="hidden" name="acc_etat" id="acc_etat" />
				<input type="text" name="numeroFiche" size="6" maxlength="4" title="Saisisez le numéro de fiche"
					placeholder="N° fiche" id="numFicAcc" style='background-color:LIGHTGREEN;font-weight:bold' tabindex=1
					onblur="this.value!=''?searchAccessoire(this.value):''"
					onsubmit="searchAccessoire(this.value); return false;" />
				<!-- <i id="loupe" class="fas fa-search link " 
				onclick="searchAccessoire(document.searchFormFiche.numeroFiche.value)"></i> -->
			</div>
			<div class="col-sm-5 col-xs-7 onMobileBlock">
				&nbsp;<button id="acc_etat_nextM" tabindex=4 class="SSMENU link" style="display:none"
					onclick="cghtEtat(this.innerHTML,this.form.numFicAcc.value)"></button>
				&nbsp;<button id="acc_modifM" tabindex=6 class="SSMENU link" style="display:none"
					onclick="updateAcc(this.form.numFicAcc.value)">Modifier</button>
				&nbsp;<button id="acc_resetM" tabindex=7 class="SSMENU link" style="display:none"
					onclick="initForm()">Annuler</button>
			</div>

			<div class="col-sm-5 col-xs-12">
				<div class="autocomplete-wrapper" id="autocomplete">
					<div class="input-box" id="inputBox">
						<input type="text" class="free-input" id="acc_commentaire" name="acc_commentaire"
							placeholder="Choisir ou saisir une valeur puis Entrée..." autocomplete="off" tabindex=2 />
					</div>
					<ul class="suggestions-list" id="suggestionsList" role="listbox"></ul>
				</div>
				<!-- <input type=text 
				style='font-size:1.2em' 
				id='acc_commentaire' 
				maxlength="50"
				placeholder="Maximun 50 caractères"
				name='acc_commentaire' 
				disabled 
				placeholder="Votre Commentaire" 
				tabindex=2 ></input> -->
			</div>
			<div class="col-sm-5 col-xs-7 maskMobile">
				&nbsp;<button id="acc_etat_next" tabindex=4 class="SSMENU link" style="display:none"
					onclick="cghtEtat(this.innerHTML,this.form.numFicAcc.value)"></button>
				&nbsp;<button id="acc_modif" tabindex=6 class="SSMENU link" style="display:none"
					onclick="updateAcc(this.form.numFicAcc.value)">Modifier</button>
				&nbsp;<button id="acc_reset" tabindex=7 class="SSMENU link" style="display:none"
					onclick="initForm()">Annuler</button>
			</div>
		</div>
	</form>
	<div class="tabAction">
		<div class="row">
			<div class="col-sm-6 col-xs-12 ">
				<span class="maskmobile">Voir les accessoires</span> [<span id="nbAcc"></span>]
			</div>
			<? if ($GET_modePage == "gestion") { ?>
				<div class="col-sm-2 col-xs-4" style="padding:3px">
					Déposé<input type="checkbox" id='etat0' onclick='filtreSuivi()' />
				</div>
			<? } ?>
			<div class="col-sm-2 col-xs-4" style="padding:3px">
				A Restituer <input type="checkbox" id='etat1' onclick='filtreSuivi()' />
			</div>
			<div class="col-sm-2 col-xs-4" style="padding:3px">
				Restitué<input type="checkbox" id='etat2' onclick='filtreSuivi()' />
			</div>
		</div>
	</div>
<? } ?>

<div id="Accessoires"></div>

<script src="<?= $jsFile ?>?v=<?= $version ?>"></script>
<!-- <script src="<?= $jsFile ?>"></script> -->
"""Recherche par mots-clés à l'aide d'un index inversé."""

from soukconnect.outils import mots_normalises


class IndexRecherche:
    """Associe chaque mot normalisé aux SKU des produits."""

    def __init__(self) -> None:
        self._index: dict[str, set[str]] = {}
        self._mots_par_sku: dict[str, set[str]] = {}

    def ajouter(self, sku: str, texte: str) -> None:
        """Ajoute ou actualise un produit dans l'index."""
        self.retirer(sku)

        mots = set(mots_normalises(texte))
        self._mots_par_sku[sku] = mots

        for mot in mots:
            self._index.setdefault(mot, set()).add(sku)

    def retirer(self, sku: str) -> None:
        """Retire un produit de l'index."""
        mots = self._mots_par_sku.pop(sku, set())

        for mot in mots:
            self._index[mot].discard(sku)

            if not self._index[mot]:
                del self._index[mot]

    def rechercher(self, requete: str) -> list[str]:
        """Renvoie les SKU contenant tous les mots recherchés."""
        mots = mots_normalises(requete)

        if not mots:
            return []

        resultats = self._index.get(mots[0], set()).copy()

        for mot in mots[1:]:
            resultats.intersection_update(self._index.get(mot, set()))

        return sorted(resultats)

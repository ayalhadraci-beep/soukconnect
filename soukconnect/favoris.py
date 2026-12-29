"""Gestion de la liste de favoris d'un client."""


class ListeFavoris:
    """Liste de favoris sans doublons, limitée à 50 produits."""

    LIMITE = 50

    def __init__(self) -> None:
        self._favoris: dict[str, None] = {}

    def ajouter(self, sku: str) -> None:
        """Ajoute un produit aux favoris."""
        if sku in self._favoris:
            return

        if len(self._favoris) >= self.LIMITE:
            raise ValueError("La liste de favoris est limitée à 50 produits.")

        self._favoris[sku] = None

    def retirer(self, sku: str) -> None:
        """Retire un produit des favoris."""
        self._favoris.pop(sku, None)

    def contient(self, sku: str) -> bool:
        """Vérifie si un produit est dans les favoris."""
        return sku in self._favoris

    def lister(self) -> list[str]:
        """Renvoie une copie de la liste des favoris."""
        return list(self._favoris)

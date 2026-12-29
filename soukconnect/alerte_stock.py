"""Alertes de stock : application du pattern Observer."""

from dataclasses import dataclass

from soukconnect.commande import Commande
from soukconnect.produit import ProduitEnStock


@dataclass(frozen=True)
class Alerte:
    sku: str
    stock_restant: int


class AlerteStock:
    def __init__(self, seuil: int = 5) -> None:
        self.seuil = seuil
        self.alertes: list[Alerte] = []

    def sur_commande_payee(self, commande: Commande) -> None:
        for ligne in commande.lignes:
            produit = ligne.produit

            if isinstance(produit, ProduitEnStock) and produit.stock < self.seuil:
                self.alertes.append(
                    Alerte(
                        sku=produit.sku,
                        stock_restant=produit.stock,
                    )
                )

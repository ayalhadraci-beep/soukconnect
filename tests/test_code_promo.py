"""Kata TDD du TP6 : tests écrits un par un, AVANT le code (rouge, vert, refactoring)."""

from datetime import date
from decimal import Decimal

import pytest

from soukconnect.code_promo import CodePromo, RemiseCodePromo
from soukconnect.commande import Commande
from soukconnect.exceptions import CodePromoInvalide
from soukconnect.panier import Panier

AUJOURD_HUI = date(2026, 3, 15)


# 1. Le cas le plus simple


def test_remise_de_10_pourcent_sur_200_dh():
    assert CodePromo("BIENVENUE", 10).remise(Decimal("200"), AUJOURD_HUI) == Decimal("20.00")


# 2. L'arrondi


def test_arrondi_de_la_remise():
    assert CodePromo("BIENVENUE", 10).remise(Decimal("149.95"), AUJOURD_HUI) == Decimal("15.00")


# 3. La normalisation


def test_normalisation_du_code():
    assert CodePromo("  ramadan15 ", 15).code == "RAMADAN15"


# 4. La validation


@pytest.mark.parametrize("pourcentage", [0, 51, -5])
def test_pourcentage_invalide(pourcentage):
    with pytest.raises(ValueError):
        CodePromo("BIENVENUE", pourcentage)


@pytest.mark.parametrize("code", ["AB", "PROMO-10!", "UN CODE", ""])
def test_code_invalide(code):
    with pytest.raises(ValueError):
        CodePromo(code, 10)


# 5. La date d'expiration


def test_code_expire():
    code = CodePromo(
        "RAMADAN15",
        15,
        expire_le=date(2026, 3, 14),
    )

    with pytest.raises(CodePromoInvalide, match="expiré"):
        code.remise(Decimal("300"), AUJOURD_HUI)


def test_code_valide_le_jour_de_expiration():
    code = CodePromo(
        "RAMADAN15",
        15,
        expire_le=date(2026, 3, 15),
    )

    assert code.remise(Decimal("300"), AUJOURD_HUI) == Decimal("45.00")


# 6. Le montant minimum


def test_montant_minimum_non_atteint():
    code = CodePromo(
        "BIENVENUE",
        10,
        montant_minimum=Decimal("500"),
    )

    with pytest.raises(CodePromoInvalide, match="minimum"):
        code.remise(Decimal("499.99"), AUJOURD_HUI)


# 7. L'intégration avec les commandes


def test_integration_code_promo_commande(youssef, huile):
    panier = Panier(youssef)
    panier.ajouter(huile, 2)

    code = CodePromo("BIENVENUE", 10)
    remise = RemiseCodePromo(code, AUJOURD_HUI)

    commande = Commande.depuis_panier(panier, remise=remise)

    assert commande.sous_total() == Decimal("269.82")

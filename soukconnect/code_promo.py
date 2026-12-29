"""Gestion des codes promotionnels."""

import re
from dataclasses import dataclass
from datetime import date
from decimal import Decimal

from soukconnect.exceptions import CodePromoInvalide
from soukconnect.outils import arrondir


@dataclass(frozen=True)
class CodePromo:
    code: str
    pourcentage: int
    expire_le: date | None = None
    montant_minimum: Decimal = Decimal("0")

    def __post_init__(self) -> None:
        code_normalise = self.code.strip().upper()
        object.__setattr__(self, "code", code_normalise)

        if not 1 <= self.pourcentage <= 50:
            raise ValueError("Le pourcentage doit être compris entre 1 et 50.")

        if not re.fullmatch(r"[A-Z0-9]{4,20}", self.code):
            raise ValueError("Code promotionnel invalide.")

    def remise(self, sous_total: Decimal, aujourd_hui: date) -> Decimal:

        if self.expire_le is not None and aujourd_hui > self.expire_le:
            raise CodePromoInvalide("Le code promo est expiré.")

        if sous_total < self.montant_minimum:
            raise CodePromoInvalide("Montant minimum non atteint.")

        return arrondir(sous_total * Decimal(self.pourcentage) / Decimal("100"))


@dataclass(frozen=True)
class RemiseCodePromo:
    code: CodePromo
    aujourd_hui: date

    def appliquer(self, montant: Decimal) -> Decimal:
        return montant - self.code.remise(montant, self.aujourd_hui)

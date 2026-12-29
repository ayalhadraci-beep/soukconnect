"""Tests d'acceptation de l'US-33 : recherche par mots-clés."""

import pytest

from soukconnect.recherche import IndexRecherche


@pytest.fixture
def index():
    recherche = IndexRecherche()

    recherche.ajouter("THE-01", "Théière en cuivre")
    recherche.ajouter("ARG-01", "Huile d'Argan biologique")
    recherche.ajouter("TAP-01", "Tapis marocain artisanal")
    recherche.ajouter("THE-02", "Théière en argent")

    return recherche


def test_recherche_simple(index):
    assert index.rechercher("tapis") == ["TAP-01"]


def test_recherche_sans_accents(index):
    assert index.rechercher("theiere") == ["THE-01", "THE-02"]


def test_recherche_sans_majuscules(index):
    assert index.rechercher("ARGAN") == ["ARG-01"]


def test_recherche_plusieurs_mots(index):
    assert index.rechercher("theiere cuivre") == ["THE-01"]


def test_recherche_aucun_resultat(index):
    assert index.rechercher("ordinateur") == []


def test_recherche_vide(index):
    assert index.rechercher("") == []


def test_recherche_avec_espaces(index):
    assert index.rechercher("  tapis  ") == ["TAP-01"]


def test_recherche_mot_inexistant(index):
    assert index.rechercher("tapis ordinateur") == []


def test_recherche_mot_repete(index):
    assert index.rechercher("tapis tapis") == ["TAP-01"]


def test_recherche_apres_ajout(index):
    index.ajouter("POT-01", "Poterie marocaine")
    assert index.rechercher("poterie") == ["POT-01"]

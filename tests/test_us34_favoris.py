"""Tests d'acceptation de l'US-34 : liste de favoris."""

import pytest

from soukconnect.favoris import ListeFavoris


@pytest.fixture
def favoris():
    return ListeFavoris()


def test_liste_initialement_vide(favoris):
    assert favoris.lister() == []


def test_ajouter_favori(favoris):
    favoris.ajouter("ARG-01")
    assert favoris.lister() == ["ARG-01"]


def test_ajouter_plusieurs_favoris(favoris):
    favoris.ajouter("ARG-01")
    favoris.ajouter("TAP-01")

    assert favoris.lister() == ["ARG-01", "TAP-01"]


def test_pas_de_doublons(favoris):
    favoris.ajouter("ARG-01")
    favoris.ajouter("ARG-01")

    assert favoris.lister() == ["ARG-01"]


def test_retirer_favori(favoris):
    favoris.ajouter("ARG-01")
    favoris.retirer("ARG-01")

    assert favoris.lister() == []


def test_retirer_favori_inexistant(favoris):
    favoris.retirer("ARG-01")

    assert favoris.lister() == []


def test_contient_favori(favoris):
    favoris.ajouter("ARG-01")

    assert favoris.contient("ARG-01")


def test_ne_contient_pas_favori(favoris):
    assert not favoris.contient("ARG-01")


def test_limite_50_favoris(favoris):
    for i in range(50):
        favoris.ajouter(f"ARG-{i:02d}")

    assert len(favoris.lister()) == 50

    with pytest.raises(ValueError):
        favoris.ajouter("TAP-01")


def test_ajouter_apres_suppression(favoris):
    for i in range(50):
        favoris.ajouter(f"ARG-{i:02d}")

    favoris.retirer("ARG-00")
    favoris.ajouter("TAP-01")

    assert len(favoris.lister()) == 50
    assert favoris.contient("TAP-01")


def test_liste_protegee(favoris):
    favoris.ajouter("ARG-01")

    copie = favoris.lister()
    copie.clear()

    assert favoris.lister() == ["ARG-01"]


def test_doublon_liste_pleine(favoris):
    for i in range(50):
        favoris.ajouter(f"ARG-{i:02d}")

    favoris.ajouter("ARG-00")

    assert len(favoris.lister()) == 50

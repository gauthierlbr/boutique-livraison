import { describe, it, expect } from 'vitest'
import { verifierStock } from '../src/stock.js'

const stock = { 'TSHIRT-01': 5, 'MUG-02': 0 }

describe('verifierStock', () => {
  it('accepte une quantité disponible', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 2)).toBe(true)
  })

  it('accepte exactement la quantité disponible', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 5)).toBe(true)
  })

  it('refuse une quantité supérieure au stock', () => {
    expect(verifierStock(stock, 'MUG-02', 1)).toBe(false)
  })

  it('signale un produit inconnu', () => {
    expect(() => verifierStock(stock, 'INCONNU', 1)).toThrow('Produit inconnu')
  })

  it('refuse une quantité nulle, négative ou décimale', () => {
    expect(() => verifierStock(stock, 'TSHIRT-01', 0)).toThrow('Quantité invalide')
    expect(() => verifierStock(stock, 'TSHIRT-01', -1)).toThrow('Quantité invalide')
    expect(() => verifierStock(stock, 'TSHIRT-01', 1.5)).toThrow('Quantité invalide')
  })
})

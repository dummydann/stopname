import { create } from 'zustand'

const useKlad = create((set) => ({
    item: [],
    addKlad: (product: any, quantity: number) => set(() => ({
        item: { product, quantity },
    })),
    resetCart: () => set (()=> ({
        item: {product: null, quantity: 0}
    }))
}))

export default useKlad;
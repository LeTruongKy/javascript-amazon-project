import formatCurrency from "../../scripts/utils/money.js";

describe('test suite: formatCurrency', () => {
    it('converts cents into dollars', () => {
        expect(formatCurrency(2095)).toEqual('20.95');

    })
    it('work with zero', () => {
        expect(formatCurrency(0)).toEqual('0.00');
    })
    it('work with round ', () => {
        expect(formatCurrency(2000.5)).toEqual('20.01');
        expect(formatCurrency(2000.4)).toEqual('20.00');
    })
    it('work with nagetive ', () => {
        expect(formatCurrency(-2095)).toEqual('-20.95');
    })
})
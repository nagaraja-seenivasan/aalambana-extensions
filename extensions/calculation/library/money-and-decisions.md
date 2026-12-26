# Money and decisions: loans, savings, expected value

## Monthly payment on a loan, total interest (EMI)
`pay = loan_payment(250000, 9.5%, 240); pay; pay * 240 - 250000` gives the payment and the interest. The rate is per year, the time in months.

## Savings that grow (compound interest, monthly deposits)
A single sum: `compound(1000, 5%, 10, 12)`, the last number is how often a year interest is added. A deposit d each month: `d = 100; r = 6%/12; n = 120; d * ((1 + r)^n - 1) / r`.

## Which option is better when the outcome is uncertain (expected value, bet, insurance)
`expected([500, 0, -200], [0.3, 0.5, 0.2])`: each outcome times its chance. The chances add up to 1. Compare the options' values, then their worst cases: a loss you can't carry counts for more than its average.

## How big a share to risk when the odds are good (Kelly)
Win b for each 1 risked, with chance p: `p = 0.55; b = 1; p - (1 - p) / b`. Below 0 means don't. Take half of it at most, because p is a guess.

## Price, discount, margin, tax
Price with 18% tax: `1200 * 1.18`. Price before tax: `1416 / 1.18`, not minus 18%. Margin is profit / price; markup is profit / cost. Two discounts of 20% and 10%: `1 - 0.8 * 0.9`, which is 28%.

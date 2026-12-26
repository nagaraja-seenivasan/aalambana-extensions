# Probability: which formula for which question

## Exactly k hits in n tries, or at most, or at least k (coins, dice, defects)
Independent tries with the same chance p: `binom_pmf(k, n, p)` for exactly k, `binom_cdf(k, n, p)` for at most k, `1 - binom_cdf(k - 1, n, p)` for at least k.
Exactly 3 sixes in 10 rolls: `binom_pmf(3, 10, 1/6)`. At least one six in 4 rolls: `1 - (5/6)^4`.

## A positive test, an alarm or a clue: how likely is it true (Bayes)
`bayes(share that has it, chance of a positive if true, chance of a positive if not)`.
1% are ill, the test finds 90%, and 5% of healthy people test positive: `bayes(1%, 90%, 5%)`, about 15%. For a second independent test, use this answer as the new first number.

## How many events in a time or place (calls an hour, faults a month)
Events that come at an average rate: `poisson_pmf(k, rate)` for exactly k, `1 - poisson_cdf(k, rate)` for more than k. More than 5 calls when 3 are usual: `1 - poisson_cdf(5, 3)`.

## Drawing cards, names or parts without putting them back
Count the ways: `ncr(good, k) * ncr(rest, n - k) / ncr(all, n)`. Two aces in 5 cards: `ncr(4, 2) * ncr(48, 3) / ncr(52, 5)`.

## A share above or below a value for heights, weights, marks (normal distribution)
`normal_cdf(x, mean, sd)` is the share below x. Taller than 185 when the mean is 175 and the deviation 7: `1 - normal_cdf(185, 175, 7)`. The value that 90% stay below: `normal_inv(0.9, 175, 7)`.

## How many tries until it works
At least one hit in n tries: `1 - (1 - p)^n`. Tries needed for a 95% chance at p = 2%: `ceil(ln(0.05) / ln(1 - 0.02))`.

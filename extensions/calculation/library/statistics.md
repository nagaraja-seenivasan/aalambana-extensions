# Statistics: averages, ranges, comparing two groups

## The average of a sample and how far off it can be (95% range, confidence interval)
`v = [12, 15, 11, 19, 23, 8, 14]; m = mean(v); e = t_inv(0.975, count(v) - 1) * stdev(v) / sqrt(count(v)); m - e; m + e`
Use the median when a few values are far out.

## A share from a survey or poll, and its margin of error
`p = 0.52; n = 400; 1.96 * sqrt(p * (1 - p) / n)` is the margin, about 5 points. For a margin e, ask about `ceil(1.96^2 * 0.25 / e^2)` people: 1068 for 3 points.

## Is version B really better than A (conversion, A/B test)
`a = 120; na = 2400; b = 156; nb = 2400; p = (a + b) / (na + nb); z = (b/nb - a/na) / sqrt(p * (1 - p) * (1/na + 1/nb)); 2 * (1 - normal_cdf(abs(z)))`
The last number is how often chance alone gives a difference this big. Below 0.05 is usually taken as real. Fix the number of visitors before you start; stopping when it looks good fools you.

## Do two things go together, and what follows (trend, correlation, forecast)
`x = [1, 2, 3, 4]; y = [10, 13, 15, 19]; corr(x, y); slope(x, y); intercept(x, y) + slope(x, y) * 5` gives the link, the change per step and the next value. Going together doesn't mean that one causes the other.

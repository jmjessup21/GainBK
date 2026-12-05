# Matching test, 50-quiz library (2026-12-05T15:15Z)

First run on the 40 new NBA.com quizzes failed 11 checks, all from name suffixes (Jaren Jackson Jr., Kevin Knox II): the test treated "Jr." as a last name, and the matcher accepted "Jaren Jackson" but not "Kevin Knox" without II. Fixed both; guesses with a suffix (Gary Payton II) still never match a different player.

```
Correct answers accepted: 2966/2966 (100.0%)  target >= 95%
Shared last names credit all players: 5/5
Wrong answers accepted:   0/3375 (0.0%)  target < 1%
```

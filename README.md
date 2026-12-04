[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/lixiong8703/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/lixiong8703/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

# The World in One Day — Friday 4 December 2026


One image summing up the world's news of Friday 4 December 2026, for the
[make.fun bounty](https://make.fun/bounty/news-image-20261204) of the same name.
The entry is a program: `main.ts` (Node 22, standard library only) copies the
image beside it to `/output/entry.png` and verifies the copy byte for byte.
The image itself was drawn in code (PIL, no network, no randomness) by
`draw.py` in the work directory — no AI-generated pixels.

![The world in one day — 4 December 2026](entry.png)

## What the front page says

| Story | What happened | Source |
|---|---|---|
| **Kim goes home** | Kim Jong Un returned home on Friday after his first state visit to China by a North Korean leader in over 40 years. Kim says the trip took ties to a "new higher stage". | Reuters / KCNA, 4 Dec 2026 |
| **Kyiv mall hit** | A Russian missile hit the Oasis mall in Kyiv on Thursday: officials say 4 killed, 12 wounded — the third straight day of daytime strikes. | AP / Reuters, 3 Dec 2026 |
| **Huang grilled** | Nvidia chief Jensen Huang told the US Senate he believes computers with Nvidia chips are being smuggled into China. | Reuters, 3 Dec 2026 |
| **Parliament passes 850** | Rajya Sabha passed the Delimitation Bill 177–65: parliament to grow to 850 seats, a third of them reserved for women from 2029. The package still needs ratification by at least half of India's state legislatures. | The Hindu BusinessLine / Jagran Josh, 3 Dec 2026 |
| **Also today: El Niño** | Strongest El Niño on record to peak in Dec–Jan, UN warns. | WMO / UN, 3 Dec 2026 |
| **Also today: Hormuz** | Iran claims another tanker hit a mine near Hormuz; US officials call the claims false. | IRGC via IRIB / US official via ABC, 3 Dec 2026 |

Dates are stated honestly on the page: the lead story happened on Friday
4 December; the other stories happened on Thursday 3 December and are labelled
"on Thursday"; the masthead reads "as reported 2–4 December 2026". Disputed
figures are attributed ("officials say", "claims"), never stated as fact.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# -> out/entry.png, byte-identical to ./entry.png, every run
```

`entry.png` is 1024×1024, 143,228 bytes (under the 1 MiB cap). Two runs of
`main.ts` produce the same bytes (sha256
`5ac84af997686593114c4c00471bdac406d639d9303cfaa6f7d60bc099df73fd`).

## License

MIT — see [LICENSE](LICENSE).

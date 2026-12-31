# English fault-code pages for khabeeralbeit.com

Hand-written from the Arabic page of the same code. Nothing here is machine translated, and nothing is added that the Arabic page does not say: every English sentence has its Arabic counterpart on the page named in the tables below. Video links are the ones on the Arabic page, never a new one.

## How to publish

Each folder under `www/` mirrors a live URL. Copy the contents of `www/` to the site root so that, for example, `www/c/en/lg/refrigerator/rf/index.html` becomes `/c/en/lg/refrigerator/rf/`. Every file replaces the thin stub at that address, so no redirects and no new routes are needed.

Compared with the stub it replaces:

- `noindex,follow` is gone; the page now has real content and should be indexed.
- `canonical` points at itself, the `hreflang` ar/en pair is kept, and the Arabic page already links to this URL.
- JSON-LD: TechArticle + BreadcrumbList + FAQPage, plus HowTo on pages that have check steps.
- GA4 (G-26PJNHHNG4) and AdSense tags, header, nav, search box and footer are copied from the site's current English shell, so nothing else on the site changes.
- Related-code links point to `/c/en/...` when that page is in these batches, and to the Arabic `/c/...` page otherwise. Regenerate with `python3 build.py` as later batches land and the links upgrade themselves.

## Batch 2: LG refrigerators, 61 pages (56,888 words)

| Path | Code | Words |
|---|---|---|
| `/c/en/lg/refrigerator/22/` | 22 | 805 |
| `/c/en/lg/refrigerator/ch/` | CH | 1000 |
| `/c/en/lg/refrigerator/cl/` | CL | 987 |
| `/c/en/lg/refrigerator/demo-mode/` | DEMO-MODE | 848 |
| `/c/en/lg/refrigerator/demo/` | DEMO | 831 |
| `/c/en/lg/refrigerator/dhf/` | DHF | 851 |
| `/c/en/lg/refrigerator/ds/` | DS | 974 |
| `/c/en/lg/refrigerator/dsf/` | DSF | 702 |
| `/c/en/lg/refrigerator/ead/` | EAD | 739 |
| `/c/en/lg/refrigerator/eas/` | EAS | 660 |
| `/c/en/lg/refrigerator/ec1/` | EC1 | 663 |
| `/c/en/lg/refrigerator/edl/` | EDL | 662 |
| `/c/en/lg/refrigerator/edr/` | EDR | 663 |
| `/c/en/lg/refrigerator/er-cf/` | ER-CF | 1075 |
| `/c/en/lg/refrigerator/er-ci/` | ER-CI | 1084 |
| `/c/en/lg/refrigerator/er-co/` | ER-CO | 1098 |
| `/c/en/lg/refrigerator/er-d/` | ER-D | 1106 |
| `/c/en/lg/refrigerator/er-d1/` | ER-D1 | 1079 |
| `/c/en/lg/refrigerator/er-d2/` | ER-D2 | 1076 |
| `/c/en/lg/refrigerator/er-dh/` | ER-DH | 1095 |
| `/c/en/lg/refrigerator/er-e1/` | ER-E1 | 1086 |
| `/c/en/lg/refrigerator/er-e2/` | ER-E2 | 1070 |
| `/c/en/lg/refrigerator/er-f1/` | ER-F1 | 1073 |
| `/c/en/lg/refrigerator/er-f2/` | ER-F2 | 1050 |
| `/c/en/lg/refrigerator/er-ff/` | ER-FF | 1312 |
| `/c/en/lg/refrigerator/er-fs/` | ER-FS | 1121 |
| `/c/en/lg/refrigerator/er-gf/` | ER-GF | 1119 |
| `/c/en/lg/refrigerator/er-gs/` | ER-GS | 1119 |
| `/c/en/lg/refrigerator/er-h1/` | ER-H1 | 1081 |
| `/c/en/lg/refrigerator/er-id/` | ER-ID | 1091 |
| `/c/en/lg/refrigerator/er-if/` | ER-IF | 1093 |
| `/c/en/lg/refrigerator/er-is/` | ER-IS | 944 |
| `/c/en/lg/refrigerator/er-iu/` | ER-IU | 1091 |
| `/c/en/lg/refrigerator/er-ls/` | ER-LS | 1078 |
| `/c/en/lg/refrigerator/er-od/` | ER-OD | 1065 |
| `/c/en/lg/refrigerator/er-r/` | ER-R | 1077 |
| `/c/en/lg/refrigerator/er-sd/` | ER-SD | 1079 |
| `/c/en/lg/refrigerator/er-us/` | ER-US | 1082 |
| `/c/en/lg/refrigerator/erc1/` | ERC1 | 733 |
| `/c/en/lg/refrigerator/euc/` | EUC | 658 |
| `/c/en/lg/refrigerator/fdh/` | FDH | 964 |
| `/c/en/lg/refrigerator/fs/` | FS | 890 |
| `/c/en/lg/refrigerator/gf/` | GF | 876 |
| `/c/en/lg/refrigerator/hi/` | HI | 831 |
| `/c/en/lg/refrigerator/hs/` | HS | 698 |
| `/c/en/lg/refrigerator/id/` | ID | 956 |
| `/c/en/lg/refrigerator/if/` | IF | 935 |
| `/c/en/lg/refrigerator/is/` | IS | 875 |
| `/c/en/lg/refrigerator/it/` | IT | 879 |
| `/c/en/lg/refrigerator/iu/` | IU | 964 |
| `/c/en/lg/refrigerator/l0/` | L0 | 728 |
| `/c/en/lg/refrigerator/las/` | LAS | 669 |
| `/c/en/lg/refrigerator/lo/` | LO | 851 |
| `/c/en/lg/refrigerator/o-ff/` | O-FF | 722 |
| `/c/en/lg/refrigerator/od/` | OD | 921 |
| `/c/en/lg/refrigerator/ras/` | RAS | 668 |
| `/c/en/lg/refrigerator/rf/` | RF | 1326 |
| `/c/en/lg/refrigerator/rs/` | RS | 917 |
| `/c/en/lg/refrigerator/sb/` | SB | 671 |
| `/c/en/lg/refrigerator/sd/` | SD | 753 |
| `/c/en/lg/refrigerator/tt/` | TT | 774 |

## Batch 1: LG washing machines, 26 pages (20,579 words)

| Path | Code | Words |
|---|---|---|
| `/c/en/lg/washing-machine/28k/` | 28K | 588 |
| `/c/en/lg/washing-machine/85k/` | 85K | 614 |
| `/c/en/lg/washing-machine/de1/` | DE1 | 783 |
| `/c/en/lg/washing-machine/de2/` | DE2 | 1046 |
| `/c/en/lg/washing-machine/de3/` | DE3 | 682 |
| `/c/en/lg/washing-machine/de4/` | DE4 | 704 |
| `/c/en/lg/washing-machine/dl/` | DL | 788 |
| `/c/en/lg/washing-machine/e0/` | E0 | 846 |
| `/c/en/lg/washing-machine/e01/` | E01 | 921 |
| `/c/en/lg/washing-machine/e02/` | E02 | 951 |
| `/c/en/lg/washing-machine/e03/` | E03 | 1003 |
| `/c/en/lg/washing-machine/e04/` | E04 | 856 |
| `/c/en/lg/washing-machine/e12/` | E12 | 845 |
| `/c/en/lg/washing-machine/e21/` | E21 | 985 |
| `/c/en/lg/washing-machine/e30/` | E30 | 934 |
| `/c/en/lg/washing-machine/e33/` | E33 | 910 |
| `/c/en/lg/washing-machine/e7/` | E7 | 790 |
| `/c/en/lg/washing-machine/eb/` | EB | 727 |
| `/c/en/lg/washing-machine/ed/` | ED | 595 |
| `/c/en/lg/washing-machine/ee/` | EE | 817 |
| `/c/en/lg/washing-machine/gas/` | GAS | 695 |
| `/c/en/lg/washing-machine/odor/` | ODOR | 672 |
| `/c/en/lg/washing-machine/op/` | OP | 569 |
| `/c/en/lg/washing-machine/pe/` | PE | 682 |
| `/c/en/lg/washing-machine/se/` | SE | 893 |
| `/c/en/lg/washing-machine/sud/` | SUD | 683 |

Arabic source of each page: the same path without `/en` (for example `/c/lg/refrigerator/rf/`). Each English page links back to it.

## Not in these batches

Already written by the other agent, left alone: LG washing machine AE, CE, CL, DE, E10, FE, FF, IE, LE, OE, PF, TCL, U5, UB, UE; LG refrigerator dH, FF, CF.

## Things the site agent should know

1. Every internal link and image in these 87 pages was checked against the live site and returns 200.
2. Every video link is checked by `build.py` against the video list on the Arabic page; the build stops if a link is not there.
3. 23 LG refrigerator pages (Er CF, Er CI, Er CO, Er d, Er d1, Er d2, Er dH, Er E1, Er E2, Er F1, Er F2, Er FS, Er GF, Er GS, Er H1, Er ID, Er IF, Er IU, Er LS, Er OD, Er R, Er SD, Er US) carry the same text, because the Arabic pages of those codes carry the same text. Google may read that as duplicate pages; merging them into one page per family is a site decision, not something the translation can fix.
4. Data problems spotted on the Arabic pages (not changed, only reported): the SE washing-machine page links a video about LE1; dE1's steps talk about the SideKick drawer while its meaning is the door; the dE2 family table gives CE a motor-overcurrent meaning that the CE page does not.

## Rebuilding

`pages/` holds the hand-written English content, `ar/` the extracted Arabic fields of each page, `cfg/` the shared English strings, the English short meaning of every code and the live slug list per appliance. `python3 build.py` writes `www/` and `www/manifest.json`; it fails loudly if a code has no English meaning or a video link is not on the Arabic page.

# Inventory Intelligence Dashboard — Specification

## Client Profile (Corrected from Actual Data)

The sales data (356,921 line items, Jan–Dec 2025) reveals a business that is **not**
a traditional department store. This is a **New England variety/general store** — closer
to Ocean State Job Lot or a locally-owned Building 19 than to Macy's or Kohl's.

| Parameter | Stated | Actual (from data) |
|-----------|--------|--------------------|
| Revenue | ~$2M | **$1.71M gross / $1.68M net** (2025) |
| SKU Count | ~12,000 | **13,738 unique SKUs sold** in 2025 |
| Avg Price Point | "Mostly cheap" | **Median $2.99, mean $4.44** |
| Gross Margin | Not stated | **56.8%** — confirms deep-discount buying |
| Business Model | 30% closeout, 70% regular | Approx confirmed: ~14% of SKUs are ephemeral (1–2 month lifespan), ~3.6% are year-round staples driving 22.8% of revenue |
| Customer Data | "Named CC receipts" | **Only 3.1% of transactions have a customer ID** (323 phone numbers, not CC names). Best customer: $2K/year. Not usable for segmentation. |
| Location | Not stated | **Massachusetts** (all records tagged MA, phone area codes 978/508/603/617) |
| Operating Hours | Not stated | **~9am–6pm**, peak 11am–1pm |
| Registers | Not stated | **3 POS terminals** (Drawer 21: 77%, Drawer 31: 22%, Drawer 11: 0.4%) |
| Returns | Not stated | **1.9% by dollar** — very low |

## What This Store Actually Is

**A high-margin, high-traffic, low-ticket variety store** that makes money through:

1. **Volume** — 72,000 transactions/year, 5.5 items per basket, $24 avg ticket
2. **Deep-discount buying** — 57% gross margin on $2.99 median items means buying
   at $1.30 and selling at $2.99. Classic closeout/surplus retail.
3. **Seasonal rotation** — garden (spring), pool (summer), ice melt (winter),
   holiday (Q4) drive major revenue swings
4. **Party/occasion supplies** — balloons, greeting cards, gift wrap are steady
   year-round traffic drivers
5. **Variety/general merchandise** — storage containers, household goods,
   cleaning supplies, batteries, eyewear as the everyday base

### Revenue Composition by Product Family

| Family | Revenue | % of Total | SKUs | Notes |
|--------|---------|------------|------|-------|
| Garden Soil/Compost | $108,378 | 6.3% | 24 | Coast of Maine brands. Huge seasonal spike Apr–Jun |
| Storage Containers | $82,123 | 4.8% | 36 | Sterilite. Year-round staple, high ticket ($12–30) |
| Misc/Unscanned Items | $52,092 | 3.0% | 48 | **Data quality problem** — items rung without barcodes |
| Greeting Cards | $34,192 | 2.0% | 49 | $1 each, 50% margin, 4,191+ transactions |
| Balloons/Party | $32,482 | 1.9% | 102 | Helium mylar + latex. Steady year-round |
| Ice Melt | $31,435 | 1.8% | 11 | Vaporizer brand. Nov–Feb seasonal |
| Eyewear | $21,753 | 1.3% | 20 | Reader glasses + sunglasses. Year-round |
| Pool Chemicals | $20,051 | 1.2% | 64 | May–Aug seasonal |
| Apparel | $19,961 | 1.2% | 18 | T-shirts, sweatshirts, ball caps |
| Live Plants/Flowers | $19,693 | 1.1% | 91 | Geraniums, hanging baskets. Apr–Jun |
| Benner Beverages | $12,176 | 0.7% | 5 | Iced tea. Steady |
| Gift Certificates | $7,988 | 0.5% | 1 | |
| **Remaining ~9,000 SKUs** | **~$1.29M** | **75%** | **~13,000** | Long tail of variety goods |

### Seasonality (the #1 Business Driver)

```
Month     Revenue    Trans   Key Driver
Jan       $87,627    4,295   Post-holiday slump
Feb       $89,184    4,535   Still slow, some Valentine
Mar      $104,645    5,121   Spring awakening
Apr      $128,836    5,776   Garden season starts
May      $183,645    7,097   PEAK — garden + outdoor
Jun      $178,417    7,272   Summer peak continues
Jul      $162,539    6,641   Pool/outdoor, July 4th
Aug      $155,397    6,488   Back to school, still summer
Sep      $115,834    5,255   Slowdown
Oct      $128,668    5,725   Halloween, fall prep
Nov      $156,632    5,981   Christmas ramp
Dec      $223,082    7,803   PEAK — Christmas + ice melt
```

**Dec is 2.5x January.** The seasonal swing is massive and must drive inventory planning.

### ABC Analysis Results

| Class | SKUs | % of SKUs | Revenue | % of Revenue | Avg Margin |
|-------|------|-----------|---------|--------------|------------|
| **A** | 4,070 | 29.6% | $1,371,554 | 80.0% | 55.8% |
| **B** | 4,340 | 31.6% | $257,192 | 15.0% | 54.2% |
| **C** | 5,328 | 38.8% | $85,759 | 5.0% | varies |

**Critical insight:** 5,328 C-class SKUs (39% of assortment) generate only $85K (5%
of revenue) — that's $16 per SKU per year, or $0.31/week. At a $2.99 price point,
most C-class items sell 5 units per year. The question isn't "how to optimize
C-class inventory" — it's "should these items exist at all?"

### SKU Lifespan Distribution

| Months Active | SKUs | % | Revenue | Signal |
|--------------|------|---|---------|--------|
| 1 month | 2,111 | 15.4% | $60K | One-time closeouts or seasonal |
| 2 months | 2,089 | 15.2% | $136K | Short-run / seasonal |
| 3 months | 2,096 | 15.3% | $171K | Seasonal quarter |
| 4–6 months | 3,884 | 28.3% | $373K | Seasonal half-year or slow movers |
| 7–11 months | 3,068 | 22.3% | $583K | Regular with gaps |
| **12 months** | **490** | **3.6%** | **$392K** | **Core staples** |

**45.9% of SKUs have a lifespan of 3 months or less.** This is not a store where
you stock a fixed assortment and reorder — it's a store in constant rotation.

### Transaction Size Distribution

| Basket Size | Transactions | % of Trans | Revenue | % of Rev |
|------------|-------------|------------|---------|----------|
| $0–$5 | 12,180 | 16.9% | $38K | 2.2% |
| $5–$10 | 13,706 | 19.0% | $105K | 6.1% |
| $10–$15 | 10,226 | 14.2% | $130K | 7.6% |
| $15–$20 | 7,915 | 11.0% | $140K | 8.2% |
| $20–$30 | 10,602 | 14.7% | $264K | 15.4% |
| $30–$50 | 9,597 | 13.3% | $372K | 21.7% |
| $50–$100 | 6,161 | 8.6% | $419K | 24.4% |
| $100–$500 | 1,592 | 2.2% | $235K | 13.7% |

**50% of transactions are under $15, but 60% of revenue comes from baskets over $30.**
The big-basket shoppers are the lifeblood of this business.

### Price Point Distribution

| Price Bracket | % of Lines | % of Revenue | Avg Margin |
|--------------|-----------|-------------|------------|
| $0–$1 | 10.7% | 2.6% | 44% |
| $1–$2 | 32.5% | 13.4% | 56% |
| $2–$3 | 19.3% | 12.2% | 61% |
| $3–$5 | 15.6% | 14.6% | 59% |
| $5–$10 | 13.6% | 23.6% | 58% |
| $10–$20 | 6.3% | 20.6% | 57% |
| $20–$50 | 1.8% | 11.1% | 51% |
| $50+ | 0.1% | 1.9% | 53% |

**63% of items sold are under $3, but only 28% of revenue.** The $5–$20 range
drives 44% of revenue despite being only 20% of volume. These are the items
where stockout analysis matters most.

---

## Dashboard Architecture

Given what the data actually shows, the dashboard priorities shift dramatically:

| Previous Assumption | Data Reality | Dashboard Impact |
|-------------------|-------------|-----------------|
| Customer segmentation is possible | Only 323 tracked customers (3%) | **Kill the customer intelligence tier entirely** |
| 30/70 closeout/regular split is known | No tag in data; must be inferred from SKU lifespan | **Build a classification algorithm, not a manual tag** |
| Reorder points per SKU | Median item is $2.99; per-SKU optimization costs more than the item | **Reorder analysis only for A-class and high-ticket items** |
| Year-round stable demand | 2.5x seasonal swing Jan→Dec, 46% of SKUs live <=3 months | **Seasonality is the central planning axis** |
| "Department store" categories | Variety store with garden center + party supplies | **Organize by product families that match actual business** |

### Three Tiers

| Tier | Audience | Refresh | Purpose |
|------|----------|---------|---------|
| **1. Daily Pulse** | Owner | Daily | "How's today/this week?" — revenue, traffic, alerts |
| **2. Inventory Health** | Owner/Buyer | Daily | "What do I need to act on?" — stockouts, dead stock, seasonal prep |
| **3. Buying Intelligence** | Buyer/Owner | Weekly/Monthly | "Am I buying right?" — SKU productivity, seasonal curves, closeout ROI |

---

## TIER 1: Daily Pulse (Single Screen)

### Top Row: 5 KPI Cards

Each card: current value, comparison to same day last year (or same week/month),
trend arrow, green/yellow/red status.

#### 1. Today's Revenue / MTD Revenue
- **Formula:** Sum of `ActualQty × Price` for current day and month
- **Comparison:** Same period last year (if data available), else prior month
- **Why:** In a 72K-transaction business, daily revenue is the vital sign.
  The owner needs to know if today is tracking vs. expectation.
- **Display:** `$X,XXX today / $XX,XXX MTD` with sparkline of last 30 days
- **Alert threshold:** Flag if daily revenue is <70% of trailing 30-day average

#### 2. Transaction Count / Avg Basket
- **Formula:** Count of distinct TransNumbers today; `Total Revenue / Trans Count`
- **Why:** Separates traffic (foot traffic) from ticket size (are people buying more?).
  In this store, foot traffic IS the business — 200+ transactions/day on average,
  280+ on Saturdays.
- **Display:** `XXX trans / $XX.XX avg basket`
- **Alert:** Flag if transactions drop >20% vs. same day of week trailing average

#### 3. Stockout Count (A-Class Items)
- **Formula:** Count of A-class SKUs with zero inventory in ERP
- **Why:** Only A-class stockouts matter economically. With 4,070 A-class SKUs
  driving 80% of revenue, each A-class stockout is a visible gap.
  A C-class item out of stock loses $0.31/week.
  An A-class item out of stock loses dollars-per-day.
- **Display:** Big number + trend. Red if >5% of A-class SKUs are stocked out.
- **Note:** This requires current inventory snapshot from ERP, not just sales data.

#### 4. Seasonal Index
- **Formula:** `Current month revenue / (Annual revenue / 12)`
  (1.0 = average month, 1.5 = 50% above average)
- **From the data:** Jan=0.61, Feb=0.62, Mar=0.73, Apr=0.90, May=1.29, Jun=1.25,
  Jul=1.14, Aug=1.09, Sep=0.81, Oct=0.90, Nov=1.10, Dec=1.56
- **Why:** Tells the owner at a glance whether the current month is performing
  above or below its seasonal expectation. "We're at $150K but December should
  be $223K — we're behind" vs. "We're at $90K and January usually does $88K —
  we're fine."
- **Display:** Current month index as a gauge (0.5 to 2.0), with target zone

#### 5. Gross Margin % (Trailing 30 Days)
- **Formula:** `(Revenue - COGS) / Revenue × 100`
- **Benchmark:** 56.8% is the 2025 average. Normal range: 50–65%.
- **Why:** Margin pressure is the early warning. If margin drops below 50%,
  the buying mix has shifted (too many high-cost/low-markup items) or markdowns
  are aggressive. If it rises above 65%, check if you're pricing too high
  (hurting traffic).
- **Display:** Percentage + 12-month sparkline

### Bottom of Tier 1: Weekly Revenue Chart

Bar chart, last 52 weeks. Current week highlighted. Overlaid with prior year
if available. Shows the seasonal wave pattern clearly.

**Day-of-week overlay:** Small sub-chart showing current week Mon–Sun vs. typical
pattern. Saturday normally does 20% of weekly revenue — if Saturday underperforms,
that's the signal.

---

## TIER 2: Inventory Health (3 Panels)

### Panel A: Stockout Alert Table

**Only for items that can and should be restocked.** This excludes:
- Ephemeral/closeout items (1–2 month lifespan) — they're SUPPOSED to sell out
- Seasonal items outside their season — ice melt in July being "stocked out" is fine
- Misc/unscanned items — no SKU to reorder

**Qualifying filter:** SKU was active in 3+ months in the past 12 months, AND
is within its expected seasonal window, AND has zero current inventory.

| Column | Description |
|--------|-------------|
| SKU / Description | Item identifier |
| ABC Class | A / B / C |
| Product Family | Garden, Storage, Cleaning, etc. |
| Avg Weekly Sales (units) | Trailing 13-week average (in-season) |
| **Est. Weekly Lost Revenue** | `Avg Weekly Sales × Price` |
| Weeks Out of Stock | Duration at zero |
| **Cumulative Lost Revenue** | `Weeks OOS × Est. Weekly Lost` |
| Last Supplier / Source | If available from purchase records |
| Seasonal Window | When this item typically sells |

**Sort by:** Cumulative Lost Revenue descending, A-class first.

**Critical distinction from previous spec:** Do NOT alert on:
- C-class items below $3 that sell <1/week (the cost of analysis exceeds the loss)
- Items outside their seasonal window
- Closeout/ephemeral items that naturally sell through to zero

Approximate thresholds based on the data:
- **A-class stockout, in-season:** RED ALERT. These items drive revenue.
  Example: Sterilite 120 QT box ($30, 262 transactions/year) out of stock = ~$50/week lost.
- **B-class stockout, in-season:** YELLOW WARNING. Worth a reorder call.
- **C-class stockout:** IGNORE unless it's a C-class item in a high-traffic
  category (greeting cards, balloons) where absence is visually noticeable.

### Panel B: Dead & Slow-Moving Inventory

Items sitting on shelves generating no revenue. **These are directly costing money:**
Per Christopher (*Logistics & SCM 6ed*), holding cost is ~25% of inventory value
per year (capital cost, storage, shrinkage, obsolescence).

| Column | Description |
|--------|-------------|
| SKU / Description | Item identifier |
| Product Family | Category |
| Likely Type | **Staple** (12mo history) / **Seasonal** / **Closeout** / **Unknown** |
| Last Sale Date | When it last sold |
| Days Since Last Sale | Non-movement period |
| Qty On Hand | Units sitting (from ERP inventory snapshot) |
| **Inventory Value at Cost** | Capital trapped |
| **Est. Holding Cost/Month** | `Value × 25% / 12` |
| Recommended Action | See below |

**Action recommendations by type:**

| Situation | Action |
|-----------|--------|
| Seasonal item, out of season, <90 days dormant | **Hold** — it'll sell next season |
| Seasonal item, >180 days dormant (missed a full season) | **Mark down 50%** or **remove** |
| Closeout item, >60 days no sale | **Mark down 30%** |
| Closeout item, >120 days no sale | **Mark down 50–75%** or **donate** |
| Staple item, >90 days no sale | **Investigate** — demand shifted? Shelf location? |
| Any item, >180 days no sale | **Liquidate** — every day costs money |

**Display:** Table + summary card showing total dead stock value ($) and
estimated monthly holding cost.

**Context from the data:** With 57% gross margins and $4.44 avg price,
the typical item costs ~$1.90. Even 500 dead units = ~$950 in trapped capital
= ~$20/month in holding cost. Doesn't sound like much, but across thousands
of C-class SKUs, it adds up fast.

### Panel C: Seasonal Readiness Monitor

**This is the most important operational panel for this specific business.**
The 2.5x seasonal swing means inventory planning IS seasonal planning.

| Season | Window | Key Products | Target Stocking Date | Status |
|--------|--------|-------------|---------------------|--------|
| **Garden** | Apr–Jun | Soil, compost, plants, pots | Stock by mid-March | Green/Yellow/Red |
| **Summer** | May–Aug | Pool chemicals, outdoor, July 4th | Stock by late April | |
| **Back to School** | Aug–Sep | Varies | Stock by late July | |
| **Halloween** | Sep–Oct | Costumes, decorations | Stock by late August | |
| **Christmas** | Nov–Dec | Decorations, gifts, wrap | Stock by mid-October | |
| **Ice Melt** | Nov–Feb | Vaporizer, rock salt | Stock by late October | |
| **Valentine** | Jan–Feb | Cards, decorations | Stock by early January | |
| **Easter** | Feb–Apr | Eggs, decorations | Stock by late January | |

For each season, show:
- **Last year's revenue** in that category during that window
- **Current inventory level** vs. last year's starting inventory
- **Gap:** Are you under-stocked vs. last year?
- **Status:** On track / Under-stocked / Over-stocked

**Source data from the analysis:**

| Seasonal Category | 2025 Revenue | Peak Month | Peak Revenue |
|------------------|-------------|------------|-------------|
| Garden/Soil/Plants | $128K combined | May | $41K |
| Christmas | $40K | Dec | $23K |
| Ice Melt | $49K | Dec | $28K |
| Pool/Summer | $22K | Jun | $6K |
| July 4th/Patriotic | $12K | Jun | $2K |
| Halloween | $3K | Oct | $2K |
| Easter | $4K | Apr | $2K |

---

## TIER 3: Buying Intelligence (Weekly/Monthly)

### Panel 3A: SKU Productivity Matrix

The central question for a 13,738-SKU variety store: **is each SKU earning its
shelf space?**

**Revenue per SKU per active month** tells you whether a SKU is "worth it":

| Performance Tier | Revenue/SKU/Month | SKU Count | Total Revenue | Action |
|-----------------|-------------------|-----------|---------------|--------|
| Stars | >$100/mo | ~800 | ~$700K | Protect. Never stockout. |
| Solid | $25–100/mo | ~2,500 | ~$500K | Maintain. Standard reorder. |
| Marginal | $5–25/mo | ~4,000 | ~$350K | Review. Keep if traffic-driving. |
| Deadweight | <$5/mo | ~6,400 | ~$160K | **Cut or don't reorder.** |

**Display:** Histogram of SKUs by revenue/month bucket. The long tail will be
dramatic — probably 3,000+ SKUs generating less than $2/month each.

**Actionable insight:** If you could replace 1,000 deadweight SKUs with 200 better-
performing closeout picks, the same shelf space generates far more revenue.
This is the buying discipline metric.

### Panel 3B: Closeout Performance Tracker

For items identified as closeout/ephemeral (lifespan <=3 months), track
the quality of buying decisions:

| Metric | How to Calculate | What It Tells You |
|--------|-----------------|-------------------|
| **Sell-Through Rate** | Units sold / Units purchased | Did you buy the right amount? |
| **Days to Sell 80%** | Days from first sale to 80% sold | How fast did it move? |
| **Realized Margin** | (Revenue - Cost) / Revenue, including markdowns | Did you make money after discounts? |
| **Revenue per Shelf-Day** | Total revenue / (Days on shelf × space allocated) | Was it worth the shelf space? |

**Summary view:** Monthly batting average — what % of closeout batches achieved
>80% sell-through within 90 days? Trend this over time to measure buying
skill improvement.

**Since closeout items have no reorder point**, the only relevant metrics are
velocity and margin. Did you buy well? Did it sell fast? Did you make money?

### Panel 3C: ABC/XYZ Classification Matrix

| | **X** (Stable, CV < 0.5) | **Y** (Variable, CV 0.5–1.0) | **Z** (Erratic, CV > 1.0) |
|--|--------------------------|-------------------------------|--------------------------|
| **A** (top 80% rev) | Auto-reorder. ~200 items. | Forecast carefully. Watch seasonality. | Monitor weekly. Seasonal spikes? |
| **B** (next 15% rev) | Auto-reorder, longer cycles. | Periodic review. | Reduce safety stock. |
| **C** (bottom 5% rev) | Min/max rules only. | **Reduce variety.** | **Eliminate.** Shelf space wasted. |

- **ABC** = by annual revenue contribution (Pareto)
- **XYZ** = by demand variability (coefficient of variation of weekly sales)
- **Apply only to items active 6+ months** (excludes seasonal-only and closeout items)

The **C-Z quadrant** (low revenue, erratic demand) in this store is probably
**3,000–4,000 SKUs**. Every one occupies shelf space that a better item could use.

**Display:** Scatter plot (X = annual revenue, Y = demand CV), color by class.
Clickable to drill into SKU detail.

### Panel 3D: Inventory Aging

- X-axis: Age buckets (0–30d, 31–60d, 61–90d, 91–180d, 180d+)
- Y-axis: Inventory value ($)
- Stacked by likely type: Staple / Seasonal / Closeout
- **Goal:** Left-weighted. Significant value in 90d+ = capital to recover.

For this store, the key aging question by type:
- **Staple items aging:** Something went wrong — demand shifted or over-ordered
- **Seasonal items aging in-season:** Normal, will sell
- **Seasonal items aging out-of-season:** Missed the window. Markdown now.
- **Closeout items aging 60d+:** Didn't sell. Markdown or eat the loss.

### Panel 3E: Day-of-Week and Hourly Patterns

From the data:

```
Day         Revenue     Trans    % of Weekly
Monday      $216,955    9,158    12.7%
Tuesday     $218,229    9,471    12.7%
Wednesday   $225,118    9,834    13.1%
Thursday    $217,878    9,514    12.7%
Friday      $262,002   11,299    15.3%
Saturday    $341,988   13,607    20.0%
Sunday      $232,336    9,107    13.6%
```

**Saturday is 1.6x a weekday.** Fri+Sat = 35% of weekly revenue.
Staff and stock accordingly. Never let A-class items stock out before a weekend.

**Hourly peak: 11am–1pm** (29% of daily revenue). Restocking should complete
before 10am.

---

## Data Quality Issues to Address

The data reveals several problems that will affect dashboard accuracy:

### 1. "Misc Item" Problem ($52K / 3% of Revenue)

10,092 line items were rung up as "Misc Item", "Misc $2.99", "Misc $4.99", etc.
with no UPC barcode. This is **$52K in untracked inventory movement** — you can't
do stockout analysis on items you can't identify.

"Misc Item" alone is the **#1 SKU by revenue** at $24,912.

**Recommendation:** Identify the top misc price points ($1.99, $2.99, $4.99, $9.99,
$19.99 are most common) and work to barcode those items. Even partial improvement
dramatically improves inventory visibility.

### 2. Zero-Cost Items ($82K Revenue)

156 SKUs show zero cost in the ERP, totaling $82K in revenue. These include:
- Misc items (no cost entered)
- Balloons/party services (labor-based, no COGS recorded)
- Gift certificates (redeemable, not physical inventory)
- Custom apparel (cost not tracked per item)

**Impact:** Margin calculations are inflated. The true overall margin is probably
50–53%, not 57%, once proper costs are assigned.

### 3. No Closeout/Regular Tag

The ERP has no field distinguishing closeout purchases from regular replenishable
stock. We can **infer** this from:
- SKU lifespan (1–3 months active → likely closeout)
- Purchase pattern (one-time large purchase → likely closeout)
- Whether the item appears in standard supplier catalogs

But inference is imperfect. A dashboard field for the buyer to tag items at
receiving time would solve this cleanly.

### 4. Quantity Field Encoding

The Quantity field stores units in thousandths (1000 = 1 unit). This is a legacy
ERP quirk. All dashboard calculations must divide by 1000. A few records show
decimal quantities (0.30, 0.65) which may be weight-based items or data errors.

### 5. Customer Tracking Gap

Only 3.1% of transactions (323 phone numbers) have customer identification.
**Customer segmentation, RFM analysis, basket analysis, and lifetime value
calculations are not feasible** with this data. To enable customer analytics,
the store would need to implement a loyalty program or consistently capture
customer identity at POS (phone number at checkout, loyalty card, etc.).

If the store could capture customer ID on even 30–40% of transactions, the
customer intelligence tier from the previous spec version would become viable
and extremely valuable for a store this size.

---

## What's Different From the Previous Version

| Previous Spec | Corrected Spec | Why |
|--------------|---------------|-----|
| 3-tier Customer Intelligence section | **Removed entirely** | Only 323 tracked customers. Data doesn't support it. |
| Customer-weighted stockout impact | **Replaced with ABC-weighted** | Can't weight by customer; weight by revenue class instead |
| RFM segmentation | **Removed** | 323 phone numbers across $12K in tracked spend is not actionable |
| Basket analysis | **Removed** | Requires customer-level data to be meaningful |
| Manual Regular/Closeout tagging | **Algorithmic inference from SKU lifespan** | No tag exists in data |
| Year-round reorder points for all SKUs | **Only for A/B-class staples, seasonally adjusted** | $2.99 median price makes per-SKU optimization uneconomical for C-class |
| Generic 60–90 day DOH target | **Split by season and type** | Garden items in Feb have 0 DOH — that's correct, not a problem |
| Flat ABC analysis | **ABC/XYZ with season awareness** | 46% of SKUs are ephemeral; ABC must account for lifespan |
| Supplier performance scorecard | **Deprioritized** | Closeout buying is opportunistic — you don't have recurring supplier relationships for 30% of inventory |
| **Not included** | **Seasonal Readiness Monitor** | The #1 operational need: are you stocked for the coming season? |
| **Not included** | **SKU Productivity / Deadweight analysis** | With 13K SKUs at $2.99 median, the long tail is the biggest margin leak |
| **Not included** | **Data Quality panel** | $52K in untracked misc items and $82K in zero-cost items need visibility |

---

## Gaps Identified from Literature Review

After cross-checking against the supply chain library, arxiv papers, and ERP
reference material, the following significant gaps were identified and should
be incorporated:

### Gap 1: GMROI (Gross Margin Return on Investment)

**Source:** Christopher (*Logistics & SCM 6ed*), Bicer (*SC Analytics*)

GMROI is THE retail-specific metric that combines margin AND turnover into a
single number. We tracked both separately but never combined them.

**Formula:** `GMROI = Gross Margin % × Inventory Turnover`
Or equivalently: `GMROI = Gross Margin $ / Average Inventory Cost $`

**Why it matters for this store:** An item with 70% margin but 1x turnover
(GMROI = 0.70) is WORSE than an item with 40% margin and 6x turnover
(GMROI = 2.40). This store's closeout items often have higher margins
but uncertain velocity — GMROI exposes whether the margin advantage holds
after accounting for how long items sit.

**Benchmarks:** GMROI > 3.0 = excellent. 2.0–3.0 = good. < 1.0 = losing money
on the inventory investment. For this store at 57% margin and ~5x turns,
overall GMROI ≈ 2.85 — healthy, but this masks huge variation by product family.

**Where to add:** Tier 1 as a KPI card (replacing or alongside Inventory Value
vs Revenue Ratio), and in the Department Scorecard (Panel E) and SKU Productivity
(Panel 3A). GMROI by product family will immediately reveal which categories are
earning their shelf space.

| Product Family | Est. Margin | Est. Turns | Est. GMROI | Verdict |
|---------------|------------|-----------|-----------|---------|
| Greeting Cards | 50% | 15x+ | 7.5+ | Excellent — high velocity |
| Storage Containers | 52% | 6x | 3.1 | Good |
| Garden Soil | 45% | 4x (seasonal) | 1.8 | Moderate — but seasonal concentration |
| Ice Melt | 55% | 3x (seasonal) | 1.7 | Moderate — seasonal capital lock |
| Closeout Apparel | 50% | 2x | 1.0 | Marginal — watch closely |

### Gap 2: Cash-to-Cash Conversion Cycle

**Source:** Collier & Evans (*Operations & SCM 3ed*), Christopher (*Logistics &
SCM 6ed*), Hugos (*Essentials of SCM 5ed*), Bicer (*SC Analytics*)

Multiple sources emphasize this as a critical metric for cash-intensive businesses.
We completely missed it.

**Formula:** `C2C = Days of Inventory + Days of Receivables - Days of Payables`

For this store:
- **Days of Inventory:** ~70 days (estimated from turnover)
- **Days of Receivables:** ~0 (cash/card at POS — money collected same day)
- **Days of Payables:** Depends on supplier terms. Closeout buys are often
  COD or net-15. Regular suppliers might be net-30.

**Estimated C2C:** 70 + 0 - 15 = **~55 days** for closeout buys,
70 + 0 - 30 = **~40 days** for regular suppliers.

**Why it matters:** Every dollar spent on inventory is locked for 40–55 days
before it returns as cash. With ~$400K in inventory, that's a significant
working capital commitment. The C2C cycle tells the owner "if I buy this
closeout lot today, I need to fund it from cash flow for X days before I
recover the money." Closeout buys that stall extend C2C dramatically.

**Where to add:** Tier 1 as a secondary metric, and in the Closeout Velocity
Tracker (Panel B) — show the projected C2C for each closeout batch.

### Gap 3: Inventory Record Accuracy

**Source:** Richards (*Logistics & SC Toolkit 3ed*), Evans (*Lean Supply Chain
at Tesco 2ed*), SAP S/4HANA reference

Richards is emphatic: **target 98–100% inventory record accuracy** through
daily cycle counting and root-cause analysis. The Tesco book notes that
replenishment confidence depends entirely on data accuracy.

**Why this is critical for THIS store:**
- "Misc Item" is the #1 SKU ($25K) — items sold without barcodes, meaning
  the ERP doesn't know they left the shelf
- $82K in zero-cost items — cost data is unreliable
- Outdated ERP likely means inventory counts are inaccurate
- **No reorder point or stockout alert system works if the on-hand counts
  are wrong.** This is a prerequisite, not an enhancement.

**What to add:**
1. **Inventory Accuracy KPI:** `Accurate SKU counts / Total SKU counts sampled`
   Target: >98%. Measure via periodic cycle counts.
2. **Cycle Counting Program:** Per Richards' ABC approach:
   - A items: count every month (4,070 SKUs ÷ 4 weeks = ~1,000/week)
   - B items: count every quarter
   - C items: count every 6 months
3. **Dashboard panel:** Track accuracy trend, top variance SKUs, root cause
   categories (receiving error, unscanned sales, shrinkage, etc.)

**Phase impact:** This should be in **Phase 1**, not later. Building dashboards
on inaccurate inventory data produces misleading alerts.

### Gap 4: Shrinkage (Theft + Damage + Administrative Error)

**Source:** Richards (*Logistics & SC Toolkit 3ed*) — lists shrinkage as a
cost component; Christopher (*Logistics & SCM 6ed*) — includes pilferage
in true inventory costs.

We completely missed this. For a high-traffic variety store with cheap items,
limited staff, and open-floor layout, shrinkage is a significant concern.

**Industry benchmark:** NRF reports average retail shrinkage at 1.4–1.6% of
revenue. For variety/discount stores with cheap, easy-to-pocket items, it
can reach 2–3%.

**For this store:** At $1.7M revenue, 2% shrinkage = **~$34K/year in losses**
— more than the revenue from many product families.

**How to measure from available data:**
- `Shrinkage = Book Inventory (ERP) - Physical Count` during cycle counts
- Track shrinkage rate by department, shelf location, and time period
- High-shrinkage departments may need different display strategies
  (locked cases, staff proximity, etc.)

**Where to add:** In the Inventory Record Accuracy panel and monthly deep dive.
Shrinkage rate should be a tracked KPI.

### Gap 5: Newsvendor Model for Closeout Buying Decisions

**Source:** Bicer (*SC Analytics*), Collier & Evans (*Operations & SCM 3ed*)

The closeout buying decision IS a newsvendor (single-period) problem: you
buy once, sell during a finite window, and leftover inventory is marked
down or written off. Multiple sources cover this extensively, but we only
addressed it as "sell-through tracking" without the underlying decision
framework.

**Framework:** The optimal closeout buy quantity depends on the **critical ratio:**

```
Critical Ratio = Cu / (Cu + Co)

Where:
  Cu = underage cost (cost of buying too few) = Selling Price - Buy Price
  Co = overage cost (cost of buying too many) = Buy Price - Salvage Value
```

**For this store's typical closeout:**
- Buy price: $1.50, Sell price: $3.99, Salvage (clearance): $0.50
- Cu = $3.99 - $1.50 = $2.49
- Co = $1.50 - $0.50 = $1.00
- Critical Ratio = 2.49 / (2.49 + 1.00) = **0.71**

This means you should stock to the 71st percentile of expected demand.
With 57% gross margins, the math favors buying slightly aggressively —
the cost of buying too few exceeds the cost of buying too many.

**Where to add:** In the Closeout Performance Tracker (Panel 3B) and as a
buying decision tool. Before a closeout purchase, estimate demand range and
apply the critical ratio. After the season, compare actual performance to
the model to improve future buying.

### Gap 6: Intermittent Demand Forecasting (Croston Method)

**Source:** Vandeput (*Data Science for SC Forecasting 2ed*), Seetharaman
(*Demand Planning with SAP IBP*)

With 5,328 C-class SKUs and thousands more selling <1 unit/week, a huge
portion of this store's assortment has **intermittent demand** — many periods
with zero sales, then occasional spikes. Standard moving-average forecasting
fails for these items.

**Vandeput's practical advice:** "A trick to use against intermittent demand
items is to aggregate the demand to a higher time horizon. For example, if
the demand is intermittent at a weekly level, you could test a monthly
forecast or even a quarterly forecast."

**Seetharaman on Croston method:** Separate the forecast into two components:
(1) the average demand SIZE when demand occurs, and (2) the average INTERVAL
between demand events. Multiply them for expected demand rate. This is far
more accurate than averaging zeros with occasional sales.

**Impact on this store:** For the ~8,000 SKUs selling <1 unit/week:
- Don't forecast at weekly level — aggregate to monthly or quarterly
- Use Croston method for A/B items with intermittent patterns
- For C-class intermittent items, don't forecast at all — use simple
  min/max rules or consider elimination

**Where to add:** In the forecasting methodology (Phase 4) and in the
ABC/XYZ matrix interpretation. Z-class items (erratic demand) should use
Croston or aggregated forecasts, not standard exponential smoothing.

### Gap 7: Direct Product Profitability (DPP) / Revenue per Shelf-Foot

**Source:** Christopher (*Logistics & SCM 6ed*) — extensive treatment of DPP

Christopher: "many successful retailers have recognised that very small net
margins can lead to excellent ROI if the productivity of capital is high,
e.g. limited inventory, **high sales per square foot**."

DPP goes beyond gross margin to include handling, stocking labor, and
space costs. While full DPP requires store layout data we don't have, a
simplified version is actionable:

**Simplified metric:** `Revenue per Shelf-Foot per Month`
- Allocate approximate linear shelf feet to each product family
- Divide monthly revenue by shelf feet

This exposes the real cost of the long tail. If 5,000 C-class SKUs occupy
40% of shelf space but generate 5% of revenue, that's an enormous
opportunity cost. Those shelf-feet could hold higher-performing items.

**Where to add:** In SKU Productivity (Panel 3A) as an enhancement when
shelf-space data becomes available. For now, use GMROI as the proxy —
it captures the same concept without requiring physical layout data.

### Gap 8: Demand Flexibility Metrics

**Source:** Hugos (*Essentials of SCM 5ed*)

Hugos identifies four performance categories: Customer Service, Internal
Efficiency, **Demand Flexibility**, and Product Development. We covered the
first two well but missed Demand Flexibility entirely.

For a seasonal variety store, flexibility metrics are critical:
- **Upside Flexibility:** Can you respond to a demand spike? (e.g., early
  warm spring → garden demand 30% above plan → can you get more soil fast?)
- **Activity Cycle Time:** How fast from ordering to shelf? For closeouts,
  this is the "buying window" — how quickly can you evaluate, buy, and
  get a closeout lot to the floor?

**Where to add:** As supplementary metrics in the Seasonal Readiness Monitor.
Track how long it takes from identifying a stocking gap to having product
on the shelf. For a store buying nationally-sourced closeouts, shipping
time matters.

### Gap 9: Markdown Optimization Timing

**Source:** Sharma (*Data Analytics and AI for Inventory & SCM*) — extensive
markdown policy modeling

Sharma: "sensitivity analysis concludes that **delay in the application of
the markdown policy will lead to a higher profit** and aside, as markdown
rises, the total cost will decrease."

Our current spec has markdown triggers at fixed intervals (60/90/120 days).
The literature suggests the **optimal markdown timing depends on:**
1. The holding cost rate (25% annual = ~0.07%/day)
2. The expected demand response to the markdown (price elasticity)
3. The salvage value at end of life (clearance/donation)

**For this store's closeouts** (buy at $1.50, sell at $3.99):
- Holding cost: $1.50 × 25%/365 = $0.001/day per unit — trivially small
- This means there's **no rush to markdown** purely on holding cost. The
  markdown trigger should be based on **velocity trajectory** (is demand
  decelerating?) rather than pure age.
- However, there IS an **opportunity cost** — shelf space occupied by a
  stalled closeout could hold a fresh, faster-moving item.

**Refined markdown logic:**
- Don't markdown based on calendar age alone
- Markdown when **velocity drops below a threshold** (e.g., <0.5 units/week
  for an item that started at 3 units/week)
- Consider seasonal context: a garden item slowing in August is natural;
  same item slowing in May is a problem

**Where to add:** Refine the Closeout Velocity Tracker (Panel B) markdown
recommendations to be velocity-based, not purely age-based.

---

## Alerts & Notifications

### Daily Morning Alert (Email/SMS by 8am)
1. **Yesterday's numbers:** Revenue, transactions, avg basket vs. trailing average
2. **A-class stockouts:** List of A-class items at zero inventory with est. daily lost revenue
3. **Weekend readiness** (Thu/Fri only): Any A-class items at risk of stocking out before Monday?

### Weekly Summary (Monday Morning)
1. Week vs. prior week vs. same week last year (when data available)
2. Seasonal readiness: inventory status for upcoming seasonal window
3. Closeout velocity: items stalled >30 days with markdown recommendations
4. Dead stock delta: how much dead stock value was added vs. cleared this week

### Monthly Deep Dive
1. Full ABC reclassification
2. SKU productivity analysis — deadweight candidates
3. Seasonal category P&L
4. Closeout buying batting average
5. Data quality report (misc item %, zero-cost items)
6. Inventory aging analysis
7. Margin trend analysis

---

## Key Formulas Reference

| Metric | Formula | Target (This Store) |
|--------|---------|-------------------|
| **GMROI** | **Gross Margin $ / Avg Inventory Cost $** | **> 2.5 overall; > 3.0 for staples** |
| Inventory Turnover (Overall) | COGS / Avg Inventory | 4–6x/year |
| Inventory Turnover (Closeout) | Closeout COGS / Avg Closeout Inv | 8–12x/year |
| Days of Inventory (Staple) | (Avg Staple Inv / Staple COGS) × 365 | 45–75 days |
| Days of Inventory (Closeout) | (Avg Closeout Inv / Closeout COGS) × 365 | 30–45 days |
| **Cash-to-Cash Cycle** | **Days of Inventory + Days Receivable - Days Payable** | **< 50 days** |
| Stockout Rate (A-class only) | OOS A-class SKUs / Active A-class SKUs | < 3% |
| Sell-Through Rate (Closeout) | Units Sold / Units Purchased | > 80% in 90 days |
| **Newsvendor Critical Ratio** | **Cu / (Cu + Co) where Cu=Price-Cost, Co=Cost-Salvage** | **~0.71 at typical margins** |
| Dead Stock % | Dead inv value / Total inv value | < 5% |
| Carrying Cost | Inventory Value × 25% annually | ~$1.70/month per $100 of inventory |
| **Inventory Record Accuracy** | **Accurate counts / Total counts sampled** | **> 98%** |
| **Shrinkage Rate** | **(Book Inventory - Physical Count) / Revenue** | **< 2%** |
| Reorder Point | (Lead Time × Avg Daily Demand) + z × σ × √LT | A/B staple items only |
| SKU Productivity | Revenue per active month | Stars >$100, Deadweight <$5 |
| Seasonal Index | Month revenue / (Annual / 12) | Range: 0.61 (Jan) to 1.56 (Dec) |
| Misc Item % | Misc revenue / Total revenue | Target: < 1% (currently 3%) |
| Basket Size | Revenue / Transaction count | Monitor trend (currently $23.82) |

---

## Implementation Priorities

### Phase 0: Data Foundation (Week 1) — NEW
1. **Baseline inventory accuracy** — physical cycle count of A-class items,
   compare to ERP. Establish current accuracy rate. (Richards: "Define the
   goal: 98–100% daily inventory records accuracy")
2. **Estimate shrinkage** from count variances
3. Ingest ERP data: sales transactions + current inventory snapshot
4. Fix Quantity encoding (÷1000), flag zero-cost items, tag misc items

**Rationale:** Building dashboards on unreliable inventory data produces
misleading alerts. Accuracy must be validated first.

### Phase 1: Foundation (Weeks 2–3)
5. Classify SKUs by lifespan (Staple / Seasonal / Closeout / Unknown)
6. Run ABC classification
7. Calculate GMROI by product family — immediate buying insight
8. Build Tier 1 Daily Pulse dashboard (including GMROI card)
9. Set up daily alert email (stockouts + revenue vs. trailing avg)
10. Begin ongoing cycle counting program (A items monthly, B quarterly, C semi-annually)

### Phase 2: Inventory Health (Weeks 4–5)
11. Stockout Alert table (A/B-class, in-season only)
12. Dead stock identification with holding cost estimates
13. Seasonal Readiness Monitor for next upcoming season
14. Data quality dashboard (misc item %, zero-cost items, inventory accuracy trend)
15. Cash-to-Cash cycle tracking (especially for closeout batches)

### Phase 3: Buying Intelligence (Weeks 6–8)
16. SKU Productivity matrix with GMROI — identify deadweight
17. Closeout velocity tracker with velocity-based markdown triggers
18. ABC/XYZ classification matrix (Croston method for intermittent Z items)
19. Inventory aging histogram
20. Seasonal category P&L
21. Newsvendor critical ratio tool for closeout buying decisions

### Phase 4: Optimization (Ongoing)
22. Automated reorder suggestions for A/B staple items
23. Seasonal demand forecasting (aggregated time horizons per Vandeput)
24. Closeout markdown optimization (velocity-based, not age-based)
25. Work with store to reduce misc item % (barcode more items)
26. Implement customer ID capture for future analytics
27. Revenue-per-shelf-foot analysis (when layout data available)

---

## Technical Notes

- **Daily ERP data pull is sufficient.** $1.7M/year ÷ ~350 operating days ≈ $4.9K/day.
  ~200 transactions/day. No real-time streaming needed.
- **Stack:** ERP data export (CSV or DB connection) → Python/dbt transforms →
  PostgreSQL → Dashboard (Metabase, Superset, or Streamlit). Simple and
  appropriate for this scale.
- **The Regular/Closeout/Seasonal classification** is the single most important
  data enrichment. Without it, every metric blends two fundamentally different
  inventory models. Build the algorithm (SKU lifespan + purchase pattern), then
  surface it for the buyer to correct edge cases.
- **Seasonal windows must be configurable.** The garden season might start in
  March some years and April others, depending on weather in New England.
- **Historical data:** This spec is based on 2025 data only. If prior years exist,
  year-over-year comparisons become the most powerful signal.

---

## Literature Sources

### Books (from Supply Chain Library)
- Christopher M., *Logistics and Supply Chain Management 6ed* (2022) — carrying cost 25% rule, service levels, obsolescence, DPP, cash-to-cash cycle, sales per square foot, shrinkage as cost component
- Hugos M., *Essentials of Supply Chain Management 5ed* (2024) — performance categories (4 dimensions including demand flexibility), tiered dashboards, EOQ, cash-to-cash, upside/outside flexibility
- Collier D. & Evans J., *Operations and Supply Chain Management 3ed* (2023) — ABC analysis, inventory turnover, reorder points, safety stock, cash-to-cash conversion cycle formulas, newsvendor problem
- Richards G., *The Logistics and Supply Chain Toolkit 3ed* (2020) — ABC/Pareto, stock turn, obsolete stock, cycle counting methodology (98-100% accuracy target), inventory accuracy audit
- Van Der Post H., *Supply Chain Analytics: A Comprehensive Guide* (2023) — KPI frameworks, dashboard design, Python visualization
- Bicer I., *Supply Chain Analytics: An Uncertainty Modeling Approach* (2023) — inventory turnover/financial performance, newsvendor model, demand uncertainty modeling, DuPont decomposition
- Gleason C., *Supply Chain Analytics 2ed* (2024) — fill rate, service level, ABC/XYZ segmentation
- Vandeput N., *Data Science for Supply Chain Forecasting 2ed* (2021) — intermittent demand handling, MAPE pitfalls, demand aggregation for sparse data, Croston method context
- Sharma D., *Data Analytics and AI for Inventory and SCM* (2022) — markdown optimization models, price-dependent demand, markdown timing sensitivity
- Evans B., *The Lean Supply Chain: Managing the Challenge at Tesco 2ed* (2018) — inventory accuracy as replenishment prerequisite, one-touch replenishment, store-level data polling

### ERP References
- Seetharaman V., *Demand Planning with SAP IBP* (2022) — ABC/XYZ segmentation, Croston method for sporadic demand, demand classification (trend/seasonal/irregular/intermittent/lumpy)
- *SAP S/4HANA Supply Chain Planning and Manufacturing* (2024) — inventory management, physical count vs system count, dashboard design
- *Microsoft Dynamics 365 For Dummies* — inventory adjustment workflows, KPI tiles
- *Mastering Microsoft Dynamics 365 Business Central* — DMAIC approach to inventory accuracy

### Arxiv Papers (Recent Research)
- Quan & Liu (2024), *InvAgent* — LLM agents for inventory management (demand forecasting, safety-stock calculation, replenishment ordering via dialogue-driven agents)
- Li et al. (2024) — Multi-agent LLM system for optimizing order quantities and delivery schedules
- JD.com agentic framework (2509.03811) — GenAI-powered supply chain planning agent for retail, demonstrated 2% improvement in stock fulfillment rate
- LLM agents in beer game / bullwhip effect studies (2602.05524v1, 2411.10184, 2505.18597) — current limitations: LLMs can underestimate ordering quantities and trigger bullwhip effects when reasoning effort increases

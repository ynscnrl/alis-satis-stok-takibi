<img src="logo.png" width="80" height="80" alt="">

# Purchase, Sales and Inventory Tracker

[Türkçe](README.md)
Track purchases, stock on hand and realized profit in a single browser tab. The interface is in Turkish.

[Live demo](https://ynscnrl.github.io/alis-satis-stok-takibi/) · [Download the latest release](https://github.com/ynscnrl/alis-satis-stok-takibi/releases/latest)

## Record your first sale

1. Select **Örnekle dene** to explore sample data. Select **Kayıtlarıma dön** to return to your own records.
2. Choose **Alış** (purchase), enter a product name, quantity and unit price in Turkish lira, then select **İşlemi kaydet** (save).
3. Choose **Satış** (sale), select the same product and enter the quantity sold and unit selling price. Sales cannot exceed available stock.
4. Check **Özet** (summary). Buying five units at 50 TL and selling two at 75 TL leaves three units worth 150 TL. Revenue is 150 TL and realized profit is 50 TL.

![Transaction form and summary](ozet.jpg)

The app uses weighted average cost. Shipping, tax and commissions are excluded. **Düzenle** changes quantity or price and recalculates later transactions. Edits that would cause negative stock are rejected. **Stoğu sil** removes the remaining units while preserving transaction history and past sales profit.

## Keep a backup

Select **Yedek indir** to download a dated JSON file. Use **Yedekten geri yükle** to select a backup. The app validates the file and checks stock movements. **Confirming replaces all current records.** Export your current data first. Backup controls are disabled in sample mode.

![Stock, backup controls and transaction history](islemler.jpg)

For offline use, download the release asset `index.html` and open it in your browser. Data stays in that browser. Clearing browser data can erase it. Keep the same browser and file location. Online and offline copies do not sync.

## Development

Run `node --test stok.test.cjs` with Node.js 22 or later. No package installation is required. See the [contribution guide](CONTRIBUTING.md).

[Report a problem or request a feature](https://github.com/ynscnrl/alis-satis-stok-takibi/issues/new/choose) · [MIT License](LICENSE)

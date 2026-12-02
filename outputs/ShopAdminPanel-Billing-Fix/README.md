# ShopDesk — Shop Admin Panel

A small shop inventory and billing system built with plain HTML/CSS/JavaScript, Core Java's built-in `HttpServer`, JDBC, and MySQL. The server reads `web/` from disk so you can edit the frontend without rebuilding Java.

## Requirements

- JDK 17 or newer
- IntelliJ IDEA (Community edition is fine)
- XAMPP with MySQL running on `localhost:3306` (default `root` user, empty password)
- Internet access on the first Maven build to download MySQL Connector/J

## Start the app

1. Install JDK 17+ and start **MySQL** from the XAMPP Control Panel.
2. Open IntelliJ IDEA and choose **Open**, then select this project's `pom.xml`. Trust the project and allow Maven to import dependencies.
3. Wait for Maven import to finish. In the top run configuration dropdown select **Shop Admin** (shared config in `.run/Shop Admin.run.xml`) and click Run. Alternatively run `shop.Main` from `src/main/java`.
4. Read the console URL, normally `http://localhost:8080`, and open it in a browser. If that port is occupied, the app tries 8081 through 8089.

At startup the app creates the `shop_admin` database and tables. It adds a few sample categories/products only when the category table is empty. Data is preserved on future runs. If an existing `products` table is missing the `low_stock` column, startup adds it automatically. The initial sample products have no stock movements; use **Stock** to record opening stock as desired.

## Database

The app uses `jdbc:mysql://localhost:3306/shop_admin`, username `root`, blank password. Optional JVM properties `shop.host`, `shop.db.port`, `shop.database`, and `shop.port` can override the defaults for a different local setup. For manual setup, import `database/schema.sql` in phpMyAdmin. The app can also initialize the schema itself.

## Features

- Product and category create/edit/delete
- Searchable, printable category-grouped price list
- Stock IN and OUT movements, balance history, low/out-of-stock indicators
- Billing with customer details, discount, GST, invoice number, print/reprint
- Bill creation locks product rows and atomically saves bill items, decreases stock, and records OUT movements; insufficient stock rejects the whole bill
- Dashboard counts and today's sales

## Troubleshooting

- **Cannot connect to MySQL:** Check that XAMPP MySQL is started and listening on port 3306. Confirm the root password matches the configured blank password. The console prints a clear startup error and exits if MySQL is unavailable.
- **Maven dependencies do not load:** Check internet access, then use IntelliJ Maven tool window → Reload All Maven Projects.
- **Port 8080 busy:** The app prints the selected available address. It scans ports 8080–8089.
- **Page says failed to fetch:** Keep the Java process running and open the exact URL printed by it.
- **Need a clean sample database:** Back up first, then drop `shop_admin` in phpMyAdmin; the next startup recreates the schema and seed data.

## Layout

```text
pom.xml
.run/Shop Admin.run.xml
database/schema.sql
src/main/java/shop/Main.java
web/index.html
web/style.css
web/app.js
```

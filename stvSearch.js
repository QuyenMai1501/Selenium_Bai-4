const { Builder, By, Key, until } = require('selenium-webdriver');

(async function runTest() {
  // Khởi tạo trình duyệt Chrome
  let driver = await new Builder().forBrowser('chrome').build();

  try {
    // Truy cập Google
    await driver.get('https://sangtacviet.app/');

    let langButton = await driver.wait(
        until.elementLocated(By.xpath("//*[normalize-space(text())='Tiếng Việt']")),
        10000
    );
    await langButton.click();

    await driver.sleep(2000);

    // Tìm ô tìm kiếm và nhập từ khóa
    let searchBox = await driver.wait(
        until.elementLocated(By.css('input[type="search"], input[name="search"], input[placeholder*="Tìm"]')),
        5000
    );

    // Nhập từ khóa và nhấn Enter
    await searchBox.sendKeys('Đấu la', Key.RETURN);

    //Chờ kết quả
    await driver.sleep(3000);

    let firstStory = await driver.wait(
        until.elementLocated(By.css('a.booksearch')),
        10000
    );
    await driver.executeScript("arguments[0].scrollIntoView({ behavior: 'smooth', block: 'center' });", firstStory);
    await driver.sleep(3000);

    await firstStory.click();

    await driver.sleep(5000);

    //In tiêu đề trang kết quả
    let title = await driver.getTitle();
    console.log("Tiêu đề trang:", title);
  } catch (error) {
    console.error('Lỗi:', error);
  } finally {
    await driver.quit();
  }
})();
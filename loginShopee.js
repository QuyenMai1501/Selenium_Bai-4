const { Builder, By, Key, until } = require('selenium-webdriver');

(async function loginShopee() {
  let driver = await new Builder().forBrowser('chrome').build();

  try {
    // Truy cập trang đăng nhập Shopee
    await driver.get('https://shopee.vn/buyer/login');

    // Chờ ô nhập username/email
    let usernameInput = await driver.wait(
      until.elementLocated(By.name('loginKey')),
      10000
    );
    await usernameInput.sendKeys('maixuangiaquyen10@gmail.com');

    // Chờ ô nhập mật khẩu
    let passwordInput = await driver.wait(
      until.elementLocated(By.name('password')),
      10000
    );
    await passwordInput.sendKeys('Quyen_1501');

    // Chờ nút đăng nhập — thử nhiều selector và kiểm tra visibility/enable
    async function findAndClickLogin() {
      const selectors = [
        'button[type="submit"]',
        'button.btn--primary',
        'button.shopee-button-solid',
        'button:contains("Đăng nhập")',
      ];

      for (const sel of selectors) {
        try {
          // Note: :contains won't work in CSS; we still try the string in case of text matches via XPath
          let elem;
          if (sel.startsWith('button:contains')) {
            // XPath matching button text (Vietnamese/English safe check)
            elem = await driver.findElement(By.xpath("//button[contains(., 'Đăng nhập') or contains(., 'Login')]") );
          } else {
            elem = await driver.findElement(By.css(sel));
          }

          // wait until visible && enabled
          await driver.wait(until.elementIsVisible(elem), 5000);
          await driver.wait(until.elementIsEnabled(elem), 5000);
          await elem.click();
          return true;
        } catch (e) {
          // ignore and try next selector
        }
      }

      // Fallback: press Enter in password field
      try {
        await passwordInput.sendKeys(Key.RETURN);
        return true;
      } catch (e) {
        return false;
      }
    }

    const clicked = await findAndClickLogin();
    if (!clicked) throw new Error('Could not find or click the login button');

  // Chờ trang chính hoặc URL thay đổi
  await driver.wait(until.urlContains('shopee.vn'), 15000);

    console.log('✅ Đăng nhập Shopee thành công!');
  } catch (error) {
    console.error('❌ Lỗi đăng nhập:', error);
    try {
      // lưu ảnh chụp màn hình và HTML để debug
      const screenshot = await driver.takeScreenshot();
      const fs = require('fs');
      fs.writeFileSync('failure.png', screenshot, 'base64');
      const pageSource = await driver.getPageSource();
      fs.writeFileSync('failure.html', pageSource, 'utf8');
      console.error('Saved failure.png and failure.html for inspection');
    } catch (saveErr) {
      console.error('Failed to save debug artifacts:', saveErr);
    }
  } finally {
    // đợi ~5 giây để dễ debug trước khi đóng trình duyệt
    try {
      await new Promise((res) => setTimeout(res, 5000));
    } catch (_) {}
    await driver.quit();
  }
})();
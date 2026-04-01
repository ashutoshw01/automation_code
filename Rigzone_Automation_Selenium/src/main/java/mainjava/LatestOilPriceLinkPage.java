package mainjava;

import java.time.Duration;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;
import org.openqa.selenium.support.PageFactory;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

public class LatestOilPriceLinkPage extends BaseClass {

	@FindBy(linkText = "Latest Oil Prices")
	WebElement oilpricelink;

	public LatestOilPriceLinkPage(WebDriver driver) {
		this.driver = driver;
		PageFactory.initElements(driver, this);
	}

public void oilprice() {
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(20));
        wait.until(ExpectedConditions.elementToBeClickable(oilpricelink)).click();

        wait.until(ExpectedConditions.presenceOfElementLocated(By.tagName("body")));
        scrollToBottomSlowly();
	}

	private void scrollToBottomSlowly() {
		if (driver instanceof JavascriptExecutor) {
			JavascriptExecutor js = (JavascriptExecutor) driver;

			// Get the total height of the page
			Long pageHeight = (Long) js.executeScript("return document.body.scrollHeight");

			// Incrementally scroll the page
			int scrollBy = 50; // Pixels to scroll at a time
			try {
				for (int currentPosition = 0; currentPosition < pageHeight; currentPosition += scrollBy) {
					js.executeScript("window.scrollBy(0, arguments[0]);", scrollBy);
					Thread.sleep(100); // Delay for smooth scrolling
				}
			} catch (InterruptedException e) {
				Thread.currentThread().interrupt(); // Restore interrupted status
				System.out.println("Scrolling interrupted: " + e.getMessage());
			}
		} else {
			System.out.println("Driver does not support JavaScript execution!");
		}
	}
}

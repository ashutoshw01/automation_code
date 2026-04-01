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

public class EventsPage extends BaseClass {

    @FindBy(xpath = "//a[contains(@href,'https://www.rigzone.com/events/')]")
    WebElement EventsHome;

    @FindBy(xpath = "//a[contains(@href,'/profile/register?eventid=64&register=0')]")
    WebElement viewEv;

    public EventsPage(WebDriver driver) {
        this.driver = driver;
        PageFactory.initElements(driver, this);
    }

    // Navigate to the Events Home Page
    public void eventhome() {
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(20));
        wait.until(ExpectedConditions.elementToBeClickable(EventsHome)).click();
    }

    // View the specific event and scroll to the bottom
    public void viewevnt() {
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(20));
        wait.until(ExpectedConditions.elementToBeClickable(viewEv)).click();

        wait.until(ExpectedConditions.presenceOfElementLocated(By.tagName("body")));
        scrollToBottomSlowly();

        String pageTitle = driver.getTitle();
        System.out.println("Page Title: " + pageTitle);
    }

    // Scroll to the bottom of the page slowly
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

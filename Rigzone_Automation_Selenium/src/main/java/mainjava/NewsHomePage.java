package mainjava;

import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;
import org.openqa.selenium.support.FindBy;
import org.openqa.selenium.support.PageFactory;

public class NewsHomePage extends BaseClass {

    // Locators
    @FindBy(xpath = "//a[contains(.,'Oil & Gas News ▼')]")
    WebElement news;

    @FindBy(xpath = "//div[contains(@class,'rz-sponsors-all-button')]")
    WebElement viewFullStory;

    @FindBy(xpath = "//a[contains(.,'Oil & Gas News ▼')]")
    WebElement mouseHover;

    @FindBy(xpath = "//a[@href='https://www.rigzone.com/news/industry_headlines/']")
    WebElement headlines;
    
    @FindBy(xpath = "//a[contains(.,'Oil & Gas News ▼')]")
    WebElement mouseHover1;
    

    @FindBy(xpath = "//a[contains(@href,'popular/')]")
    WebElement mostpopular;
    
  

    // Constructor to initialize WebDriver and PageFactory
    public NewsHomePage(WebDriver driver) {
        this.driver = driver;
        PageFactory.initElements(driver, this);
    }

    // Method to interact with News Home Page
    public void openNewsHome() throws InterruptedException {
        // Click on the 'news' element
        news.click();

        // Scroll down using JavaScript Executor
        JavascriptExecutor js = (JavascriptExecutor) driver;
        js.executeScript("window.scrollBy(0, 300);");

        // Click on 'View Full Story' button
        viewFullStory.click();

        // Print the title of the page
        String pageTitle = driver.getTitle();
        System.out.println("Page Title: " + pageTitle);

        // Hover over 'mouseHover' element using Actions
        Actions act = new Actions(driver);
        act.moveToElement(mouseHover).perform();

        // Click on 'headlines' link
        headlines.click();
        
        Actions act1 = new Actions(driver);
        act1.moveToElement(mouseHover1).perform();
        
     // Click on 'Most Popular' link
        mostpopular.click();
        scrollToBottomSlowly();
	}
	private void scrollToBottomSlowly() {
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
            e.printStackTrace();
        }
    }




        
        
    }
    


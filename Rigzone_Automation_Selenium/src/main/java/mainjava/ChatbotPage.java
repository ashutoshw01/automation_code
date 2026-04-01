package mainjava;

import java.time.Duration;

import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;
import org.openqa.selenium.support.PageFactory;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

public class ChatbotPage extends BaseClass {

	 @FindBy(xpath =  "//a[contains(@href,'/rigzonegpt/')]" )
	    WebElement rigzongptclick;
	 
	 @FindBy (xpath="//a[contains(@href,'#ChatbotSection')]")
	 WebElement chatBot;
	 
	 @FindBy (xpath="//button[contains(@class,'cta-button1')]")
	 WebElement trynow;
	 
	 @FindBy (xpath="//textarea[contains(@class,'sendmsg')]")
	 WebElement send;
	 
	 @FindBy (xpath="//img[contains(@class,'send_img')]")
	 WebElement ask;
	  
	 @FindBy (xpath = "//div[contains(@id,'downArrow')]")
	 WebElement godown;
    // Initialization of page variables - locators of the current page
    public  ChatbotPage(WebDriver driver) {
        this.driver = driver;
        PageFactory.initElements(driver, this);
    }
    // Method to perform login
    public void rigzoneAIopen() {
        rigzongptclick.click();
        chatBot.click();
        trynow.click();
        
}
    public void sendq(String question, WebDriver driver) throws InterruptedException   {
    	
            // Scroll to the element
            JavascriptExecutor js = (JavascriptExecutor) driver;
            js.executeScript("window.scrollBy(0, 1000);");
            
            WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(5));
            wait.until(ExpectedConditions.visibilityOf(send));
            wait.until(ExpectedConditions.elementToBeClickable(ask));

            
            send.sendKeys(question);
            ask.click();
            
            Thread.sleep(5000);
            js.executeScript("window.scrollBy(0, 800);");
   
    }
    
   
    }
    	
    	
    
    


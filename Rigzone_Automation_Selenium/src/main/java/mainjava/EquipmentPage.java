package mainjava;

import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;
import org.openqa.selenium.support.PageFactory;

public class EquipmentPage extends BaseClass {
	
	
	
	@FindBy (xpath="//a[contains(@href,'https://www.rigzone.com/equipment/')]")
	WebElement viewequip;
	
	
	public EquipmentPage (WebDriver driver) {
	this.driver = driver;
	PageFactory.initElements(driver,this);
	
	}
	
	public void viewequipment () {
		viewequip.click();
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


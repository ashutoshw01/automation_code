package mainjava;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.PageFactory;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.openqa.selenium.support.ui.ExpectedConditions;

public class CategoryLandingPage extends BaseClass {

    private WebDriver driver;
    private WebDriverWait wait;
    private Set<String> visitedLinks = new HashSet<>(); // To avoid duplicate clicks

    // Constructor
    public CategoryLandingPage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, java.time.Duration.ofSeconds(10));
        PageFactory.initElements(driver, this);
    }

    // ** Method to open the Category Landing Page **
    public void openCategoryPage() {
        driver.get("https://qa.rigzone.com/category/salary-insights-1/");
        System.out.println("✅ Opened Category Landing Page.");
    }

    // ** Method to click all hyperlinks on the page **
    public void clickAllLinks() {
        List<WebElement> links = driver.findElements(By.xpath("//a[@href]")); // Only clickable <a> tags

        System.out.println("🔗 Total Clickable Links Found: " + links.size());

        for (int i = 0; i < links.size(); i++) {
            WebElement link = links.get(i);

            String url = link.getAttribute("href");
            if (url != null && !visitedLinks.contains(url)) {
                visitedLinks.add(url);

                try {
                    System.out.println("📌 Clicking: " + url);
                    wait.until(ExpectedConditions.elementToBeClickable(link)).click(); // Wait and Click
                    Thread.sleep(2000); // Wait for navigation (Replace with WebDriverWait if needed)

                    driver.navigate().back(); // Navigate back to original page
                    Thread.sleep(2000);

                    links = driver.findElements(By.xpath("//a[@href]")); // Refresh links after navigation
                } catch (Exception e) {
                    System.out.println("⚠️ Error clicking link: " + url + " - " + e.getMessage());
                }
            }
        }
    }
}

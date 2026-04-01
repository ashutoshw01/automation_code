package mainjava;

import java.io.IOException;
import java.net.HttpURLConnection;
import java.net.MalformedURLException;
import java.net.URL;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.openqa.selenium.*;
import org.openqa.selenium.support.PageFactory;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

public class HomeAllLinksPage extends BaseClass {
    private WebDriver driver;
    private WebDriverWait wait;
    private Set<String> visitedLinks = new HashSet<>(); // Avoid duplicate clicks

    public HomeAllLinksPage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, java.time.Duration.ofSeconds(10));
        PageFactory.initElements(driver, this);
    }

    // Print all links and return number of broken links
    public int printAllLinks() {
        List<WebElement> elements = driver.findElements(By.xpath("//a[@href] | //img[@src] | //script[@src] | //link[@href]"));
        System.out.println("🔗 Total Elements with Links: " + elements.size());
        int brokenLinkCount = 0;

        for (WebElement element : elements) {
            String url = element.getAttribute("href");
            if (url == null || url.isEmpty()) {
                url = element.getAttribute("src");
            }

            if (url != null && !url.isEmpty() && !visitedLinks.contains(url)) {
                visitedLinks.add(url);
                System.out.println("📌 Checking: " + url);
                if (!isLinkWorking(url, element.getTagName())) {
                    brokenLinkCount++;
                }
            }
        }
        return brokenLinkCount;
    }

    private boolean isLinkWorking(String linkUrl, String tagName) {
        try {
            URL url = new URL(linkUrl);
            HttpURLConnection connection = (HttpURLConnection) url.openConnection();
            connection.setRequestMethod("HEAD");
            connection.setConnectTimeout(5000);
            connection.setReadTimeout(5000);
            connection.connect();

            int responseCode = connection.getResponseCode();
            if (responseCode >= 400) {
                System.out.println("🚨 Broken Link in <" + tagName + ">: " + linkUrl + " (Response Code: " + responseCode + ")");
                return false;
            } else {
                System.out.println("✅ Working Link: " + linkUrl);
                return true;
            }
        } catch (MalformedURLException e) {
            System.out.println("❌ Invalid URL in <" + tagName + ">: " + linkUrl + " | " + e.getMessage());
        } catch (IOException e) {
            System.out.println("⚠️ Unable to check link in <" + tagName + ">: " + linkUrl + " | " + e.getMessage());
        }
        return false;
    }

    public void clickAllLinks() {
        List<WebElement> links = driver.findElements(By.xpath("//a[@href]"));
        System.out.println("🔗 Total Clickable Links: " + links.size());

        for (int i = 0; i < links.size(); i++) {
            WebElement link = links.get(i);
            String url = link.getAttribute("href");
            if (url == null || url.isEmpty() || visitedLinks.contains(url)) {
                continue;
            }

            visitedLinks.add(url);
            try {
                wait.until(ExpectedConditions.elementToBeClickable(link));
                link.click();
                System.out.println("👉 Clicked: " + url);

                wait.until(ExpectedConditions.jsReturnsValue("return document.readyState === 'complete';"));
                driver.navigate().back();
                wait.until(ExpectedConditions.jsReturnsValue("return document.readyState === 'complete';"));
                links = driver.findElements(By.xpath("//a[@href]"));

            } catch (StaleElementReferenceException e) {
                System.out.println("⚠️ Stale element encountered. Retrying...");
                links = driver.findElements(By.xpath("//a[@href]"));
                i--;
            } catch (Exception e) {
                System.out.println("❌ Error clicking link: " + url + " | " + e.getMessage());
            }
        }
    }
}
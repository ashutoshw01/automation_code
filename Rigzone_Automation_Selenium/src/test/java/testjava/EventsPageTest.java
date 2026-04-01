package testjava;

import org.testng.annotations.BeforeClass;
import org.testng.annotations.Test;
import mainjava.EventsPage;

public class EventsPageTest extends BaseTest {

    private EventsPage ehome;

    @BeforeClass
    public void setUp() {
        // Initialize the EventsPage object
        ehome = new EventsPage(driver);
    }

    @Test(priority = 1)
    public void verifyLogin() {
        // Verify login functionality
        login.LoginMethod("ashutoshw@ymail.com", "12345678");
        System.out.println("Login successful.");
    }

    @Test(priority = 2)
    public void navigateToEventsHome() {
        // Navigate to the events home page
        ehome.eventhome();
        System.out.println("Navigated to Events Home.");
    }

    @Test(priority = 3)
    public void viewEvent() {
        // View the specific event
        ehome.viewevnt();
        System.out.println("Viewed the event and scrolled to the bottom.");
    }
}

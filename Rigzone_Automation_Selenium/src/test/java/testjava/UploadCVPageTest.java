package testjava;

import org.testng.annotations.Test;

public class UploadCVPageTest extends BaseTest {
	
	 @Test(priority = 1)
	    public void verifyLogin() {
	        // Verify login functionality
	        login.LoginMethod("ashutoshw@ymail.com", "12345678");
	        System.out.println("Login successful.");
	 }
	 
	 @Test(priority=2)
	 public void openhub() throws InterruptedException {
		 Hub.candidatehub();
	 }
	 
}


package testjava;

import org.testng.annotations.Test;

public class SocialPageTest extends BaseTest{
	
	@Test(priority=1)
    public void verifylogin() {
        login.LoginMethod("ashutoshw@ymail.com", "12345678");   
	}
	
	
	@Test(priority=2)
	
	public void checkSocial() {
		socialhome.social();
	}

}

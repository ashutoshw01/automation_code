package testjava;

import org.testng.annotations.Test;

public class JobSearchPageTest extends BaseTest {

	
    @Test(priority=1)
    public void verifylogin() {
        login.LoginMethod("ashutoshwetf@gmail.com", "12345678");
    }
    
    @Test(priority=2)
    public void verifyjobshome() throws InterruptedException {
    	jhome.verifyjobhome("oil",driver);
  
    }
    
    
}

//add jobshometest case
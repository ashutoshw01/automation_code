package testjava;

import org.testng.annotations.Test;

public class ChatbotPageTest extends BaseTest {
	
	
	@Test(priority=1)
    public void verifylogin() {
        login.LoginMethod("ashutoshw@ymail.com", "12345678");
    }
    
    @Test(priority=2)
    public void rigzoneAIopenee() {
    chtbt.rigzoneAIopen();
    
  
    }
    
    @Test(priority=3)
    public void sendquestion() throws InterruptedException  {
    	snd.sendq("What is drilling?", driver);
    
    }
}



	



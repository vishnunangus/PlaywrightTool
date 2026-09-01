Feature: Groups Module

<<<<<<< HEAD
    @Regression 
=======
    @Regression
>>>>>>> 2c4197ce4e472dc7ad8ee3271a1bed120a1d83d5

    Scenario Outline: Validate a group can be created

        Given I open the DS application
        When I login with "<username>" and "<password>"
        Then I Click on Login button
        And Click on Launch button
        Then Validate user logged in to the DS Homepage
        And Validate the user is logged in with Tennessee Dot
        Then I click on the Groups tab
        And Validate that I am on the groups page
        Then I click on create group button
        And I enter the Group name as "Group Name"
        Then I enter the Group description as "Group Description"
        And I click on save button while group creation
        Then I validate the success message for the group creation
        And I click on back button
        Then Validate the created is present in the list of groups

        Examples:
            | username                      | password      |
            | vishnu.nangunuri@kanerika.com | Vishumona432@ |



<<<<<<< HEAD
    @Regression
=======
    @Regression @Now

>>>>>>> 2c4197ce4e472dc7ad8ee3271a1bed120a1d83d5
    Scenario Outline: Validate Staff can be added on group creation and validate the added count of members

        Given I open the DS application
        When I login with "<username>" and "<password>"
        Then I Click on Login button
        And Click on Launch button
        Then Validate user logged in to the DS Homepage
        And Validate the user is logged in with Tennessee Dot
        Then I click on the Groups tab
        And Validate that I am on the groups page
        Then I click on create group button
        And I enter the Group name as "Group Name"
        Then I enter the Group description as "Group Description"
        And I click on save button while group creation
        Then I validate the success message for the group creation
        And I click on Group staffing
        Then I fetch the count of members assigned to the group
        And I add the first member from the page number one
        Then Validate the success message on adding staff from page one
        Then I validate the members count got incremented by one
        Then I Navigate to page number two
        Then I fetch the count of members assigned to the group after page one assignment
        And I add the first member from the page number two
        Then Validate the success message on adding staff from page two
        Then I fetch the count of members assigned to the group after page two assignment
        Then I validate the members count got incremented by one after adding members in page two
        And I click on back button
        And I enter the Group name in the search result as "Group Name"
        Then Validate the members count on the group list row matches the members inside the group




        Examples:
            | username                      | password      |
            | vishnu.nangunuri@kanerika.com | Vishumona432@ |

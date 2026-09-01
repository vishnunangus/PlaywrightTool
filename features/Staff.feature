Feature: Staff Module

    The user should be able to manage staff and contractors in the DS application

    @Regression @new

    Scenario Outline: Validation of a new staff creation
        Given I open the DS application
        When I login with "<username>" and "<password>"
        Then I Click on Login button
        And Click on Launch button
        Then Validate user logged in to the DS Homepage
        And Validate the user is logged in with Tennessee Dot
        When I click on staff and contractor module
        And  I click on Add button to add a new staff
        And I click on add staff button
        And I enter the staff  Firstname
        And  I enter the staff  Lastname
        And I enter the staff email
        And I click on role dropdown
        And I select the Administrator role from dropdow
        And I enter the staff phone number
        And I click on save button
        Then I validate staff added successfully message
        And I click on close button from the popup

        Examples:
            | username                      | password      |
            | vishnu.nangunuri@kanerika.com | Vishumona432@ |




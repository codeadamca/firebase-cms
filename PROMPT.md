## Firebase CMS Prompt

Here is the prompt I used in class to generate the board game CMS:

We are building a CMS using Firebase. We are using vanilla JavaScript. We are hosting this on GitHUb Pages. We are using the CDN to import the Firebase SDK.

The CMS manages a list of my favourite board games. My database includes:

publishers
 - id
 - name
 - logo
 - url

games
 - id
 - name
 - release_year
 - image
 - url
 - bgg_rating
 - bgg_url
 - publisher_id


 Can you make a CMS to manage my baord games. Using the  Realtime Database, Authenication, and Storage. 
 
 We are storing files using Fireabse Storage.

 Or:

 We are manually uploading images to GitHub and manually adding the raw URL to our CMS. The image field should just be a textbox.

 The CMS starst with a login page that conencts to a dahboard. From there users can manage publishers and board games.
# Project overview

## Working title
Personalized access for Emborg Professional customers

## Context
Emborg Professional's public site presents product categories, product pages, regional availability wording, and contact routes. This prototype explores a signed-in layer that could make product information more relevant to returning business users.

## Code organization
The implementation has two independently installable and deployable applications: `frontend/` contains the React/Vite interface, and `backend/` contains the Node/Express API and MongoDB models. Each owns its dependencies, lockfile, environment settings, setup guide, and deployment configuration.

## Problem to investigate
Business customers may have different markets, foodservice roles, and product needs. It is not yet known whether a personalized account would help them find relevant information more efficiently or whether the added registration and sign-in steps would create friction.

## Research question
How might a personalized account experience help Emborg Professional users access product information relevant to their business needs?

## Prototype hypothesis
Users who choose a market, foodservice segment, and product interests may find a tailored dashboard useful for returning tasks such as revisiting products and checking prior sample orders. This is a hypothesis to evaluate, not an established finding.

## Intended users
- Foodservice buyers, chefs, sourcing and procurement staff, and other professional customers
- For early classroom testing, students may act as exploratory participants; their feedback should not be presented as representative of Emborg's B2B customers

## Features in scope
1. Registration and login
2. Business profile: company, role, market, and foodservice segment
3. Personalization preferences: product categories and segment
4. Personalized recommendations and content
5. Dashboard with favorites and synthetic order history

## Out of scope
- Production deployment or modifications to the live Emborg site
- Real orders, payments, pricing, inventory, delivery promises, CRM, or distributor integrations
- Marketing automation or sending email
- Storing real customer information

## Evaluation focus
- Can users register and understand the information requested?
- Does the dashboard make it clear why content is personalized?
- Can users edit or reset their preferences?
- Can users identify that the orders are sample records?
- Does the value of personalization justify the sign-in step?

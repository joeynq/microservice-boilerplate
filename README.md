# TODO:

```sh
# Create a new api `${name}-server`, `${name}-http`, `${name}-ws`
pnpm @cli api:create "auth" --http --ws

# Create a new controller, mappers and model with resource's name
pnpm @cli api:create-resource "Contact" --parent "User" --api "auth"
pnpm @cli api:create-mapper --model "User" --entity "UserEntity"

# Migrate an domain to the latest entities version
pnpm @cli domain:migrate "name" 

# Create a new entity with entity's name in domain and its service
pnpm @cli domain:create-entity "account" --domain "auth" --service 
```
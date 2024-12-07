
`@Hassaine/chatapp-backend` is a chat application backend project of [NestJS](https://nestjs.com) and [Prisma](https://prisma.io) stack.



## 2. Installation
### 2.1. NodeJS
This backend server has implemented through TypeScript and it runs on the NodeJS. Therefore, to mount this backend server on your local machine, you've to install the NodeJS.

  - https://nodejs.org/en/

### 2.2. PostgreSQL
> ```bash
> bash postgres.sh
>```
>
> If you've installed Docker, then run the script above.

Otherwise, visit below PostgreSQL official site and install it manually.

https://www.enterprisedb.com/downloads/postgres-postgresql-downloads

After that, run the `npm run schema <root-account> <password>` command. 

Database schema for BBS backend system would be automatically constructed.

```bash
npm run schema postgres root
```

### 2.3. Repository
From now on, you can start the backend server development, right now. 

Just download this project through the git clone command and install dependencies by the npm install command. After those preparations, you can start the development by typing the `npm run start:dev` your app run in interactive mode.

```bash
# CLONE REPOSITORY
git clone https://github.com/Hassaine/chatapp-backend
cd bbs-backend

# INSTALL DEPENDENCIES
npm install

# START DEVELOPMENT
npm run start:dev
```



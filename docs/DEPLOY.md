# Deploy Taskflow with Vercel and MongoDB Atlas

```mermaid
flowchart LR
  U[Browser] --> V[Vercel project]
  V -- "/api/..." --> B["backend service<br>Spring Boot in a container"]
  V -- "everything else" --> F["frontend service<br>Angular files"]
  B --> M[(MongoDB Atlas)]
```

Vercel has no built-in Java support, but it can run a Docker container. [`vercel.json`](../vercel.json) describes both parts of the project, and [`backend/Dockerfile`](../backend/Dockerfile) builds the API. You do not need Docker on your computer.

> Vercel's [services](https://vercel.com/docs/services) and [container runtime](https://vercel.com/docs/functions/runtimes/container) are in beta. If they give you trouble, use [the plan B](#plan-b-run-the-api-on-render).

## 1. Create the database on Atlas

1. Sign up at [mongodb.com/atlas](https://www.mongodb.com/atlas) and create a **Free** cluster. Choose the region **AWS / N. Virginia (us-east-1)**: Vercel runs in the same place by default, so requests are faster.
2. In **Database Access**, add a user with a password. Use only letters and digits in the password; other characters must be encoded in the address.
3. In **Network Access**, add `0.0.0.0/0`. Vercel's addresses change all the time, so Atlas has to accept connections from anywhere. The username and password are then your only protection, so make the password long and random.
4. Press **Connect**, then **Drivers**, choose **Java**, and copy the connection string. Put your password in place of `<db_password>`:

```text
mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

Never commit this address to Git: it contains your password.

## 2. Try Atlas from your computer

Java does not need any code changes: Spring Boot reads the address from `MONGODB_URI`.

```powershell
cd backend
$env:MONGODB_URI = "mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority"
.\run.cmd
```

Start the website as usual and create an account. The `taskflow` database appears in Atlas under **Browse Collections**, and in MongoDB Compass if you connect with the same address.

Close the terminal afterwards to go back to your local database.

## 3. Deploy to Vercel

1. Push your code to the `main` branch on GitHub.
2. Create a secret for the login tokens, and copy the result:

   ```powershell
   node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
   ```

3. On [vercel.com/new](https://vercel.com/new), import the repository. Keep the **Root Directory** as the top folder of the repository, where `vercel.json` is.
4. Add the **Environment Variables**:

   | Name | Value |
   | --- | --- |
   | `MONGODB_URI` | the Atlas connection string |
   | `JWT_SECRET` | the secret from step 2 |

   `JWT_SECRET` is required here. Vercel stops the API when nobody uses it, and without a fixed secret everyone would be logged out each time.

5. Press **Deploy**. From now on, every push to `main` deploys again.

### Check that it works

- `https://YOUR-PROJECT.vercel.app` shows the home page.
- `https://YOUR-PROJECT.vercel.app/api/tasks` answers with **error 401**. That is correct: the API is running and asks for a login.
- Create an account and add a task, then look for it in Atlas.

The first request after about 5 quiet minutes is slow, because the API has to start again.

## Problems

| What you see | What to do |
| --- | --- |
| Creating an account fails, and the log says `MongoTimeoutException` | Check `0.0.0.0/0` in Network Access, and that the cluster is not paused. Atlas pauses free clusters after 30 days without connections. |
| The log says `bad auth` or `Authentication failed` | The user or password in `MONGODB_URI` is wrong. It is the database user, not your Atlas login. |
| The log says `JWT_SECRET must be at least 32 characters long` | Create a longer secret, as in step 2. |
| Nothing changes after editing a variable | Redeploy. Variables are only read by new deployments. |

The API's messages are in your Vercel project under **Logs**.

## Plan B: run the API on Render

The website stays on Vercel, and [Render](https://render.com) runs the same Dockerfile. Its free service sleeps after 15 minutes and takes about a minute to wake up.

1. Open [dashboard.render.com](https://dashboard.render.com) (this is Render, not Vercel). Press **+ New**, then **Web Service**, and connect the repository. Set **Language** to **Docker**, **Root Directory** to `backend`, and **Compute** to **Free**.
2. Add the same `MONGODB_URI` and `JWT_SECRET` there, and deploy.
3. In `vercel.json`, remove the `backend` service and send `/api` to Render:

   ```json
   { "source": "/api/(.*)", "destination": "https://YOUR-API.onrender.com/api/$1" }
   ```

4. Push the change.

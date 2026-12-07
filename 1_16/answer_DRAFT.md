# 1.16 (optional, because 1.15 is done instead): draft plan

Only one of 1.15 and 1.16 is needed. If you also want 1.16:
1. Push the 1.15 image to Docker Hub first.
2. On render.com: New, Web Service, "Deploy an existing image", image `docker.io/USERNAME/hello-homework`, port 3000, free plan.
3. When Render shows the public URL (https://....onrender.com), write it into a file 1_16/answer with a short
   description of what you did, commit and push.

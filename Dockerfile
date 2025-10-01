FROM node:18-alpine AS build
WORKDIR /app

# Install backend deps
COPY backend/package.json ./backend/package.json
RUN npm install --prefix backend

# Install frontend deps and build
COPY frontend/package.json ./frontend/package.json
RUN npm install --prefix frontend
COPY frontend ./frontend
RUN npm run build --prefix frontend

# Final stage
FROM node:18-alpine
WORKDIR /app
COPY --from=build /app/backend /app/backend
COPY --from=build /app/frontend/build /app/frontend/build
WORKDIR /app/backend
EXPOSE 3000
CMD ["node", "server.js"]

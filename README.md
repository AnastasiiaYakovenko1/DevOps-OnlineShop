\# DVO-L3-7F2A91



\# DevOps Lab 3 — OnlineShop у Kubernetes



\## Опис проєкту



Мета лабораторної роботи — розгортання вебзастосунку OnlineShop у Kubernetes за допомогою Minikube та Docker.



Проєкт складається з трьох компонентів:

\- \*\*Frontend\*\* — вебінтерфейс на Nginx.

\- \*\*Backend\*\* — REST API на Node.js та Express.

\- \*\*Database\*\* — PostgreSQL.



\## Використані технології



\- Docker та Docker Desktop

\- Kubernetes

\- Minikube

\- kubectl

\- Node.js

\- Express

\- Nginx

\- PostgreSQL



\## Docker-образи



Використовуються образи з GitHub Container Registry:



| Компонент | Образ |

|---|---|

| Backend | `ghcr.io/anastasiiayakovenko1/onlineshop-backend` |

| Frontend | `ghcr.io/anastasiiayakovenko1/onlineshop-frontend` |

| Database | `ghcr.io/anastasiiayakovenko1/onlineshop-database` |



Для компонентів підготовлено версії `1.0.0` та `1.1.0`.



\## Структура Kubernetes



У каталозі `k8s/` розміщені маніфести:



\- `00-namespace.yaml` — Namespace `onlineshop`.

\- `01-configmap.yaml` — параметри конфігурації.

\- `02-secret.yaml` — тестові секретні параметри.

\- `03-database-pvc.yaml` — PersistentVolumeClaim для PostgreSQL.

\- `04-database-deployment.yaml` — Deployment бази даних.

\- `05-database-service.yaml` — Service бази даних.

\- `06-backend-deployment.yaml` — Deployment Backend.

\- `07-backend-service.yaml` — Service Backend.

\- `08-frontend-deployment.yaml` — Deployment Frontend.

\- `09-frontend-service.yaml` — NodePort Service Frontend.



\## Запуск проєкту



Переконатися, що Docker Desktop запущений.



Запустити Minikube:



```powershell

minikube start --driver=docker

```



Увімкнути необхідні компоненти:



```powershell

minikube addons enable metrics-server

minikube addons enable ingress

```



Перейти до каталогу Kubernetes:



```powershell

cd k8s

```



Застосувати всі маніфести:



```powershell

kubectl apply -f .

```



Перевірити ресурси:



```powershell

kubectl get all -n onlineshop

kubectl get pvc -n onlineshop

```



\## Доступ до застосунку



Отримати адресу Frontend:



```powershell

minikube service frontend -n onlineshop --url

```



Для Docker Driver у Windows термінал із цією командою потрібно залишити відкритим.



\## Перевірка конфігурації



Перевірити параметри ConfigMap:



```powershell

kubectl exec deployment/backend -n onlineshop -- printenv PORT

kubectl exec deployment/backend -n onlineshop -- printenv APP\_ENV

```



Перевірити секретний параметр:



```powershell

kubectl exec deployment/database -n onlineshop -- printenv POSTGRES\_PASSWORD

```



У маніфестах використовуються тестові облікові дані.



\## Перевірка Kubernetes



Під час лабораторної роботи перевірено:



\- Розгортання застосунку в окремому Namespace.

\- Роботу Deployment, ReplicaSet і Service.

\- Роботу ConfigMap і Secret.

\- Зберігання даних через PVC.

\- Самовідновлення після видалення Pod.

\- Масштабування Backend до трьох реплік.

\- Rolling Update з версії `1.0.0` до `1.1.0`.

\- Rollback до версії `1.0.0`.

\- Діагностику помилки `ImagePullBackOff`.

\- Перегляд логів та параметрів контейнерів.



\## Повернення до початкового стану



```powershell

kubectl set image deployment/backend backend=ghcr.io/anastasiiayakovenko1/onlineshop-backend:1.0.0 -n onlineshop

kubectl rollout status deployment/backend -n onlineshop

```



\## Подяки



\[ВСТАВИТИ ПОВНЕ ТОЧНЕ ФОРМУЛЮВАННЯ ПОДЯКИ З МЕТОДИЧНИХ ВИМОГ]




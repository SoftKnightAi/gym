```mermaid
erDiagram
    cache {
        VARCHAR key PK
        MEDIUMTEXT value
        BIGINT expiration
    }
    cache_locks {
        VARCHAR key PK
        VARCHAR owner
        BIGINT expiration
    }
    check_ins {
        BIGINT id PK
        BIGINT user_id FK
        BIGINT class_session_id FK
        ENUM type
        DATETIME checked_in_at
        DATETIME checked_out_at
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    class_bookings {
        BIGINT id PK
        BIGINT class_session_id FK
        BIGINT user_id FK
        ENUM status
        UNSIGNEDTINYINTEGER waitlist_position
        TIMESTAMP booked_at
        TIMESTAMP cancelled_at
        TIMESTAMP attended_at
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    class_sessions {
        BIGINT id PK
        BIGINT class_id FK
        BIGINT coach_id FK
        DATETIME starts_at
        DATETIME ends_at
        UNSIGNEDSMALLINTEGER capacity
        VARCHAR location
        ENUM status
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    classes {
        BIGINT id PK
        VARCHAR name
        VARCHAR slug
        ENUM category
        ENUM level
        UNSIGNEDSMALLINTEGER duration_minutes
        TEXT description
        BIGINT coach_id FK
        BOOLEAN is_active
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    coaches {
        BIGINT id PK
        VARCHAR name
        VARCHAR slug
        VARCHAR title
        TEXT bio
        VARCHAR avatar_path
        BIGINT user_id FK
        UNSIGNEDTINYINTEGER sort_order
        BOOLEAN is_published
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    failed_jobs {
        BIGINT id PK
        VARCHAR uuid
        VARCHAR connection
        VARCHAR queue
        LONGTEXT payload
        LONGTEXT exception
        TIMESTAMP failed_at
    }
    goals {
        BIGINT id PK
        BIGINT user_id FK
        VARCHAR title
        DECIMAL(10) target_value
        DECIMAL(10) current_value
        VARCHAR unit
        ENUM period
        DATE starts_on
        DATE ends_on
        BOOLEAN is_active
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    job_batches {
        VARCHAR id PK
        VARCHAR name
        INT total_jobs
        INT pending_jobs
        INT failed_jobs
        LONGTEXT failed_job_ids
        MEDIUMTEXT options
        INT cancelled_at
        INT created_at
        INT finished_at
    }
    jobs {
        BIGINT id PK
        VARCHAR queue
        LONGTEXT payload
        UNSIGNEDSMALLINTEGER attempts
        INT reserved_at
        INT available_at
        INT created_at
    }
    memberships {
        BIGINT id PK
        BIGINT user_id FK
        BIGINT plan_id FK
        ENUM status
        DECIMAL(8) price
        CHAR currency
        DATE starts_on
        DATE renews_on
        DATE ends_on
        BOOLEAN auto_renew
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    passkeys {
        BIGINT id PK
        BIGINT user_id FK
        VARCHAR name
        VARCHAR credential_id
        JSON credential
        TIMESTAMP last_used_at
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    password_reset_tokens {
        VARCHAR email PK
        VARCHAR token
        TIMESTAMP created_at
    }
    payments {
        BIGINT id PK
        BIGINT user_id FK
        BIGINT membership_id FK
        DECIMAL(10) amount
        CHAR currency
        ENUM status
        VARCHAR reference
        DATETIME paid_at
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    plans {
        BIGINT id PK
        VARCHAR name
        VARCHAR slug
        DECIMAL(8) price
        CHAR currency
        ENUM billing_interval
        UNSIGNEDSMALLINTEGER trial_days
        UNSIGNEDTINYINTEGER classes_per_week
        UNSIGNEDTINYINTEGER pt_sessions_per_month
        UNSIGNEDTINYINTEGER guest_passes_per_month
        BOOLEAN priority_booking
        JSON features
        BOOLEAN featured
        BOOLEAN is_active
        UNSIGNEDTINYINTEGER sort_order
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    sessions {
        VARCHAR id PK
        BIGINT user_id FK
        VARCHAR(45) ip_address
        TEXT user_agent
        LONGTEXT payload
        INT last_activity
    }
    testimonials {
        BIGINT id PK
        BIGINT user_id FK
        VARCHAR name
        TEXT quote
        VARCHAR detail
        UNSIGNEDTINYINTEGER sort_order
        BOOLEAN is_published
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    users {
        BIGINT id PK
        VARCHAR name
        VARCHAR email
        TIMESTAMP email_verified_at
        VARCHAR password
        VARCHAR(100) remember_token
        TIMESTAMP created_at
        TIMESTAMP updated_at
        TEXT two_factor_secret
        TEXT two_factor_recovery_codes
        TIMESTAMP two_factor_confirmed_at
        ENUM role
        VARCHAR phone
        VARCHAR avatar_path
    }
    workouts {
        BIGINT id PK
        BIGINT user_id FK
        BIGINT class_booking_id FK
        VARCHAR title
        DATETIME performed_at
        UNSIGNEDSMALLINTEGER duration_minutes
        UNSIGNEDSMALLINTEGER calories_burned
        DECIMAL(10) volume_kg
        DECIMAL(7) max_weight_kg
        TEXT notes
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    check_ins }o--o| class_sessions : "session"
    check_ins }o--|| users : "user"
    class_bookings }o--|| class_sessions : "session"
    class_bookings }o--|| users : "user"
    class_sessions }o--|| classes : "gymClass"
    class_sessions }o--o| coaches : "coach"
    classes }o--o| coaches : "coach"
    classes ||--o{ class_sessions : "sessions"
    coaches }o--o| users : "user"
    goals }o--|| users : "user"
    memberships }o--|| plans : "plan"
    passkeys }o--|| users : "user_id"
    payments }o--o| memberships : "membership"
    payments }o--|| users : "user"
    sessions }o--o| users : "user_id"
    testimonials }o--o| users : "user"
    users ||--o| memberships : "currentMembership"
    workouts }o--|| class_bookings : "booking"
    workouts }o--o| class_bookings : "class_booking_id"
    workouts }o--|| users : "user"
```

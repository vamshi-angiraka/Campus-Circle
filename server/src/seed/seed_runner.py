"""
Idempotent database seed runner.
Run with:  python -m src.seed.seed_runner
Safe to run multiple times — uses get-or-create semantics, never duplicates.
"""
from src.core.database import SessionLocal
from src.core.logging import configure_logging, get_logger
from src.models.category import Category
from src.models.college import College
from src.models.department import Department
from src.seed.seed_data import CATEGORIES, COLLEGES, DEPARTMENTS

configure_logging()
logger = get_logger(__name__)


def seed_colleges_and_departments(db) -> None:
    for college_data in COLLEGES:
        college = db.query(College).filter_by(name=college_data["name"]).first()
        if college is None:
            college = College(**college_data)
            db.add(college)
            db.flush()
            logger.info("Created college: %s", college.name)
        for dept_name in DEPARTMENTS:
            exists = db.query(Department).filter_by(college_id=college.id, name=dept_name).first()
            if exists is None:
                db.add(Department(college_id=college.id, name=dept_name))
                logger.info("Created department: %s / %s", college.name, dept_name)


def seed_categories(db) -> None:
    for name in CATEGORIES:
        exists = db.query(Category).filter_by(name=name).first()
        if exists is None:
            db.add(Category(name=name))
            logger.info("Created category: %s", name)


def run() -> None:
    db = SessionLocal()
    try:
        seed_colleges_and_departments(db)
        seed_categories(db)
        db.commit()
        logger.info("Seed completed successfully.")
    except Exception:
        db.rollback()
        logger.exception("Seed failed — rolled back.")
        raise
    finally:
        db.close()


if __name__ == "__main__":
    run()

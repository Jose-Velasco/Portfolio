from django.core.exceptions import ValidationError
from django.test import SimpleTestCase

from backend.models import Project

AWARD_FIELDS = ("award", "awardDetail", "awardLevel")

class ProjectAwardTests(SimpleTestCase):
  def validate(self, **award_values):
    project = Project(title="URBAN-SYN", **award_values)
    other_fields = [field.name for field in Project._meta.fields if field.name not in AWARD_FIELDS]
    project.full_clean(exclude=other_fields, validate_unique=False)

  def test_project_without_award_is_valid(self):
    self.validate()

  def test_award_with_each_level_is_valid(self):
    for level in ("gold", "silver", "bronze"):
      with self.subTest(level=level):
        self.validate(award="Best of Expo", awardLevel=level)

  def test_award_without_level_is_rejected(self):
    with self.assertRaisesMessage(ValidationError, "Choose an award level"):
      self.validate(award="Best of Expo")

  def test_unknown_level_is_rejected(self):
    with self.assertRaises(ValidationError) as raised:
      self.validate(award="Best of Expo", awardLevel="platinum")
    self.assertIn("awardLevel", raised.exception.message_dict)

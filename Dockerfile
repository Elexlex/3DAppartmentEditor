FROM postgres:17
COPY room_design_dump.tar /room_design_dump.tar
CMD ["bash", "-c", "pg_restore --verbose --no-acl --no-owner --dbname=$DATABASE_URL /room_design_dump.tar"]
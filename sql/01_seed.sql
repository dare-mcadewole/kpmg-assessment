INSERT INTO Tasks (Title, Description, Status, Priority)
SELECT v.Title,v.Description,v.Status,v.Priority FROM (VALUES
 ('Fix login bug','Investigate login','completed','high'),
 ('Build dashboard','Create UI','pending','medium'),
 ('Update API','Improve endpoint','completed','high'),
 ('Write tests','Cover validation','pending','low'),
 ('Review documentation','Update README','pending','medium')
) AS v(Title,Description,Status,Priority)
WHERE NOT EXISTS (SELECT 1 FROM Tasks);
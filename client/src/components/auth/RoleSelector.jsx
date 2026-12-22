import Icon from "./Icon";
const roles = [
  { value: 'trainee', icon: 'directions_run', title: 'מתאמנת', description: 'ביצוע ומעקב אימונים' },
  { value: 'trainer', icon: 'sports', title: 'מאמנת', description: 'ניהול מתאמנות ותוכניות' },
];
export default function RoleSelector({ role, setRole }) {
  return (
              <fieldset className="gymfit-role-field">
                <legend>תפקיד במערכת</legend>
                <div className="gymfit-role-options">
                  {roles.map((item) => (
                    <label className="gymfit-role-option" key={item.value}>
                      <input type="radio" name="userRole" value={item.value}
                        checked={role === item.value} onChange={(event) => setRole(event.target.value)} />
                      <div className="gymfit-role-card">
                        <div className="gymfit-role-title">
                          <Icon>{item.icon}</Icon>
                          <span>{item.title}</span>
                        </div>
                        <span className="gymfit-role-description">{item.description}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </fieldset>
  );
}

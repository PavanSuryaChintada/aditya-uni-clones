import { useState } from 'react'

const bloodShareData = [
  { group: 'A+', take: 'O+ O- A+ A-', give: 'A+ AB+' },
  { group: 'A-', take: 'O- A-', give: 'A+ A- AB+ AB-' },
  { group: 'B+', take: 'O+ O- B+ B-', give: 'B+ AB+' },
  { group: 'B-', take: 'O- B-', give: 'B+ B- AB+ AB-' },
  { group: 'AB+', take: 'O+ O- A+ A- B+ B- AB+ AB-', give: 'AB+' },
  { group: 'AB-', take: 'O- A- B- AB-', give: 'AB+ AB-' },
  { group: 'O+', take: 'O+ O-', give: 'O+ A+ B+ AB+' },
  { group: 'O-', take: 'O-', give: 'O+ A+ B+ AB+ O- A- B- AB-' },
]

const BloodShare = () => {
  const [selectedGroup, setSelectedGroup] = useState(bloodShareData[0])

  return (
    <>
      <div className="bloodShareHead">
        <span className="sectionTitle__small">
          <i className="fa-solid fa-heart btn__icon" />
          Learn About Donation
        </span>
        <h2>Learn About Donation</h2>
      </div>

      <div className="eachBloodGroupName">
        {bloodShareData.map((bloodGroup) => (
          <div
            key={bloodGroup.group}
            role="button"
            tabIndex={0}
            className={`singleBloodGroup ${
              selectedGroup.group === bloodGroup.group ? 'active' : ''
            }`}
            onClick={() => setSelectedGroup(bloodGroup)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setSelectedGroup(bloodGroup)
              }
            }}
          >
            {bloodGroup.group}
          </div>
        ))}
      </div>

      <div className="bloodDataAndImg">
        <div className="bloodGroupTakeAndGive">
          <div className="bloodGroupTake">
            <div className="bloodGroupTakeIcon">
              <img src="/media/Reciever.png" alt="Can receive from" />
            </div>
            <div className="bloodGroupTakeMat">
              <div className="bloodGroupTakeHead">Can Recieve From:</div>
              <div className="bloodGroupTakeGroups">{selectedGroup.take}</div>
            </div>
          </div>

          <div className="bloodGroupGive">
            <div className="bloodGroupGiveIcon">
              <img src="/media/Donor.png" alt="Can donate to" />
            </div>
            <div className="bloodGroupGiveMat">
              <div className="bloodGroupGiveHead">Can Donate To:</div>
              <div className="bloodGroupGiveGroups">{selectedGroup.give}</div>
            </div>
          </div>
        </div>

        <div className="bloodGroupImg">
          <img
            src="/media/gtnu_c3uh_220606-removebg-preview.png"
            alt="Blood bag donation illustration"
          />
        </div>
      </div>
    </>
  )
}

export default BloodShare
